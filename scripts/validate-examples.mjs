#!/usr/bin/env node
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
for(const name of ['task-board','studio-web','weekend-app']){
  console.log(`\nValidate example: ${name}`);
  const result=spawnSync(process.execPath,['scripts/validate_artifacts.js','--project',`examples/${name}/prototype`],{cwd:root,stdio:'inherit'});
  if(result.error)throw result.error;
  if(result.status!==0)process.exit(result.status||1);
}
