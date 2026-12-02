#!/usr/bin/env node
// Build a self-contained, <= 3 MB, strict 2-level zip archive for WorkBuddy / Skill marketplaces.
// Does NOT modify any source files in the repository; all path flattening happens in a temp staging dir.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const DEFAULT_MAX_BYTES = 3 * 1024 * 1024; // 3 MB WorkBuddy limit
const RAW_BASE = 'https://raw.githubusercontent.com/Jerry0114/prd-to-prototype/main/';

const PRESET_IDS = ['antd-admin', 'tdesign-mobile', 'semi-workspace', 'antdx-ai'];

const EXCLUDED_NAMES = new Set([
  '.DS_Store',
  'Thumbs.db',
  '__MACOSX',
  'node_modules',
  'manual-annotations.json',
]);

const EXCLUDED_SCRIPTS = new Set([
  'pack-skill.mjs',
  'audit-public.mjs',
  'validate-examples.mjs',
]);

function parseArgs(argv) {
  const opts = {
    skillName: 'prd-to-html-prototype',
    out: null,
    maxBytes: DEFAULT_MAX_BYTES,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--name' && argv[i + 1]) {
      opts.skillName = argv[++i];
    } else if (arg === '--out' && argv[i + 1]) {
      opts.out = path.resolve(argv[++i]);
    } else if (arg === '--max-mb' && argv[i + 1]) {
      opts.maxBytes = Math.floor(Number(argv[++i]) * 1024 * 1024);
    }
  }
  if (!opts.out) {
    opts.out = path.join(ROOT, 'dist', `${opts.skillName}-workbuddy.zip`);
  }
  return opts;
}

function isSkipped(name) {
  return EXCLUDED_NAMES.has(name) || name.startsWith('._') || name.endsWith('report.md') || name.endsWith('report.json');
}

function copyFlatDir(srcDir, destDir, filterFn = () => true) {
  fs.mkdirSync(destDir, { recursive: true });
  for (const entry of fs.readdirSync(srcDir)) {
    if (isSkipped(entry) || !filterFn(entry)) continue;
    const srcAbs = path.join(srcDir, entry);
    const stat = fs.statSync(srcAbs);
    if (stat.isDirectory()) continue;
    fs.copyFileSync(srcAbs, path.join(destDir, entry));
  }
}

function rewriteDesignSystemRefs(text) {
  let out = text;
  for (const preset of PRESET_IDS) {
    out = out.replaceAll(`assets/design-systems/${preset}/`, `design-systems/${preset}.`);
    out = out.replaceAll(`../assets/design-systems/${preset}/`, `../design-systems/${preset}.`);
  }
  out = out.replaceAll('../assets/design-systems/', '../design-systems/');
  out = out.replaceAll('assets/design-systems/', 'design-systems/');
  return out;
}

function enrichWorkBuddyFrontmatter(skillText, pkgVersion, skillName) {
  const fmMatch = skillText.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (!fmMatch) {
    throw new Error('SKILL.md is missing YAML frontmatter');
  }
  const rest = skillText.slice(fmMatch[0].length);
  const frontmatter = [
    '---',
    `name: ${skillName}`,
    `version: "${pkgVersion}"`,
    'display_name: "PRD 原型生成"',
    'display_name_en: "PRD to HTML Prototype"',
    'description: "将 Markdown PRD 转换为可追溯需求模型、页面地图、逐页定义、确认关卡和可交互的 Web 或移动端 HTML 原型；内置多页面查看器、模块标注、本地备注持久化和结构校验。适用于从需求文档制作或更新原型、开发交付说明和页面跳转验证，不用于直接交付生产应用。"',
    'description_zh: "将 Markdown PRD 转换为可追溯需求模型、页面地图、逐页定义、确认关卡和可交互的 Web 或移动端 HTML 原型；内置离线查看器、4 套开源风格设计规范、模块标注与结构校验。"',
    'description_en: "Convert Markdown PRDs into traceable requirement models, human-confirmed page maps and briefs, and interactive Web or Mobile HTML prototypes with an offline viewer, four built-in design systems, module annotations, and validation."',
    'license: MIT',
    'metadata:',
    '  author: "老邵"',
    '  brand: "邵聊职场AI"',
    `  version: "${pkgVersion}"`,
    '  official_account: "邵聊职场AI"',
    '  support_wechat: "shao_thinklab"',
    '  homepage: "https://github.com/Jerry0114/prd-to-prototype"',
    '---',
    '',
  ].join('\n');
  return frontmatter + rest;
}

function stageRootFiles(stageRoot, skillName) {
  const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  const pkgVersion = pkg.version || '1.0.0';

  for (const file of ['SKILL.md', 'LICENSE', 'THIRD_PARTY_NOTICES.md', 'package.json', 'README.md']) {
    const src = path.join(ROOT, file);
    if (!fs.existsSync(src)) throw new Error(`Missing required root file: ${file}`);
    let content = fs.readFileSync(src, 'utf8');

    if (file === 'README.md') {
      content = content.replace(
        /src="(?:\.\/)?((?:assets\/readme|docs)\/[^"]+)"/g,
        (_, p) => `src="${RAW_BASE}${p}"`,
      );
      content = content.replace(
        /\]\((?:\.\/)?((?:assets\/readme|docs)\/[^)]+)\)/g,
        (_, p) => `](${RAW_BASE}${p})`,
      );
      content = rewriteDesignSystemRefs(content);
    } else if (file === 'SKILL.md') {
      content = enrichWorkBuddyFrontmatter(content, pkgVersion, skillName);
      content = rewriteDesignSystemRefs(content);
      content = content
        .replaceAll('Skill 的 `assets/prototype-viewer/`', 'Skill 的 `viewer/`')
        .replaceAll('Skill `assets/prototype-viewer/prototype-mark.svg`', 'Skill `viewer/prototype-mark.svg`');
    }

    fs.writeFileSync(path.join(stageRoot, file), content, 'utf8');
  }
}

function stageSimpleDirs(stageRoot) {
  copyFlatDir(path.join(ROOT, 'agents'), path.join(stageRoot, 'agents'));
  copyFlatDir(path.join(ROOT, 'schemas'), path.join(stageRoot, 'schemas'));
  copyFlatDir(path.join(ROOT, 'references'), path.join(stageRoot, 'references'));

  // Rewrite references docs so paths point cleanly to 2-level design-systems/ and viewer/
  const refsDir = path.join(stageRoot, 'references');
  for (const entry of fs.readdirSync(refsDir)) {
    const full = path.join(refsDir, entry);
    if (!entry.endsWith('.md')) continue;
    let text = fs.readFileSync(full, 'utf8');
    text = rewriteDesignSystemRefs(text);
    text = text
      .replaceAll('`assets/prototype-viewer/prototype-mark.svg`', '`viewer/prototype-mark.svg`')
      .replaceAll('`assets/prototype-viewer/select-controls.css`', '`viewer/select-controls.css`');
    fs.writeFileSync(full, text, 'utf8');
  }
}

function stageViewer(stageRoot) {
  copyFlatDir(path.join(ROOT, 'assets', 'prototype-viewer'), path.join(stageRoot, 'viewer'));
}

function stageScripts(stageRoot) {
  const destScripts = path.join(stageRoot, 'scripts');
  copyFlatDir(path.join(ROOT, 'scripts'), destScripts, (name) => !EXCLUDED_SCRIPTS.has(name));
  // Flatten scripts/lib/*.js directly into scripts/*.js
  const libDir = path.join(ROOT, 'scripts', 'lib');
  if (fs.existsSync(libDir)) {
    copyFlatDir(libDir, destScripts);
  }

  for (const entry of fs.readdirSync(destScripts)) {
    const full = path.join(destScripts, entry);
    let code = fs.readFileSync(full, 'utf8');
    code = code
      .replaceAll('require("./lib/', 'require("./')
      .replaceAll("require('./lib/", "require('./")
      .replaceAll('../assets/prototype-viewer', '../viewer');
    fs.writeFileSync(full, code, 'utf8');
  }
}

function stageDesignSystems(stageRoot) {
  const srcRoot = path.join(ROOT, 'assets', 'design-systems');
  const destDir = path.join(stageRoot, 'design-systems');
  fs.mkdirSync(destDir, { recursive: true });

  // registry.json
  const registryRaw = fs.readFileSync(path.join(srcRoot, 'registry.json'), 'utf8');
  fs.writeFileSync(path.join(destDir, 'registry.json'), rewriteDesignSystemRefs(registryRaw), 'utf8');

  // index.html
  let indexHtml = fs.readFileSync(path.join(srcRoot, 'index.html'), 'utf8');
  for (const preset of PRESET_IDS) {
    indexHtml = indexHtml
      .replaceAll(`./${preset}/`, `./${preset}.`)
      .replaceAll(`"${preset}/`, `"${preset}.`)
      .replaceAll(`'${preset}/`, `'${preset}.`);
  }
  indexHtml = rewriteDesignSystemRefs(indexHtml);
  fs.writeFileSync(path.join(destDir, 'index.html'), indexHtml, 'utf8');

  // Flatten each preset's files into design-systems/<preset>.<filename>
  for (const preset of PRESET_IDS) {
    const presetDir = path.join(srcRoot, preset);
    if (!fs.existsSync(presetDir)) continue;
    for (const file of fs.readdirSync(presetDir)) {
      if (isSkipped(file)) continue;
      const srcAbs = path.join(presetDir, file);
      if (fs.statSync(srcAbs).isDirectory()) continue;
      const destName = `${preset}.${file}`;
      if (file.endsWith('.html') || file.endsWith('.md') || file.endsWith('.json') || file.endsWith('.css')) {
        let text = fs.readFileSync(srcAbs, 'utf8');
        if (file === 'spec.html') {
          text = text
            .replaceAll('href="./tokens.css"', `href="./${preset}.tokens.css"`)
            .replaceAll('href="../index.html"', 'href="./index.html"');
        }
        text = rewriteDesignSystemRefs(text);
        fs.writeFileSync(path.join(destDir, destName), text, 'utf8');
      } else {
        fs.copyFileSync(srcAbs, path.join(destDir, destName));
      }
    }
  }
}

function verifyTwoLevelMax(stageRoot) {
  const violations = [];
  let fileCount = 0;

  function walk(dir, relPrefix) {
    for (const entry of fs.readdirSync(dir)) {
      const full = path.join(dir, entry);
      const rel = relPrefix ? `${relPrefix}/${entry}` : entry;
      const depth = rel.split('/').length;
      if (fs.statSync(full).isDirectory()) {
        if (depth > 1) {
          violations.push(`nested directory (>2 levels): ${rel}/`);
        }
        walk(full, rel);
      } else {
        fileCount += 1;
        if (depth > 2) {
          violations.push(`file deeper than 2 levels: ${rel}`);
        }
      }
    }
  }

  walk(stageRoot, '');
  if (violations.length > 0) {
    throw new Error(`WorkBuddy 2-level structure violated:\n  - ${violations.join('\n  - ')}`);
  }
  return fileCount;
}

function zipDirectory(stageRoot, outZip) {
  fs.mkdirSync(path.dirname(outZip), { recursive: true });
  if (fs.existsSync(outZip)) fs.unlinkSync(outZip);
  execFileSync('zip', ['-r', '-9', '-X', '-q', outZip, '.'], {
    cwd: stageRoot,
    stdio: 'inherit',
  });
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const stageRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'prd-skill-workbuddy-'));

  try {
    stageRootFiles(stageRoot, opts.skillName);
    stageSimpleDirs(stageRoot);
    stageViewer(stageRoot);
    stageScripts(stageRoot);
    stageDesignSystems(stageRoot);

    const fileCount = verifyTwoLevelMax(stageRoot);
    zipDirectory(stageRoot, opts.out);

    const sizeBytes = fs.statSync(opts.out).size;
    const sizeKb = (sizeBytes / 1024).toFixed(1);
    const limitMb = (opts.maxBytes / (1024 * 1024)).toFixed(2);
    if (sizeBytes > opts.maxBytes) {
      throw new Error(`Archive ${sizeKb} KB exceeds limit of ${limitMb} MB`);
    }

    console.log(`PASS: packed ${path.relative(ROOT, opts.out)}`);
    console.log(`  Structure: strict 2-level (root + 1 subdir max), ${fileCount} files`);
    console.log(`  Size:      ${sizeKb} KB / ${limitMb} MB limit`);
  } finally {
    fs.rmSync(stageRoot, { recursive: true, force: true });
  }
}

try {
  main();
} catch (error) {
  console.error(`FAIL: ${error.message}`);
  process.exitCode = 1;
}
