// Run from a consumer checkout: node tools/vendor.mjs sync /path/to/H0D-Shared FULL_SHA /path/to/consumer/vendor/h0d-shared
// Verification requires only the checked-in directory and its lock file.
import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,mkdirSync,readdirSync,lstatSync,existsSync,renameSync,rmSync,mkdtempSync} from 'node:fs';
import {join,resolve,dirname,basename} from 'node:path';
import {createHash} from 'node:crypto';
const sha256=b=>createHash('sha256').update(b).digest('hex');
const git=(repo,args)=>execFileSync('git',['-C',repo,...args],{maxBuffer:10*1024*1024});
function files(dir,prefix=''){
  const out=[];for(const name of readdirSync(dir).sort()){
    const path=join(dir,name),rel=prefix+name,s=lstatSync(path);
    if(s.isSymbolicLink())throw Error('Symlink forbidden: '+rel);
    if(s.isDirectory())out.push(...files(path,rel+'/'));
    else if(s.isFile())out.push(rel);else throw Error('Unsupported path: '+rel);
  }return out;
}
function verify(dir){
  if(lstatSync(dir).isSymbolicLink())throw Error('Vendor root symlink');
  const lock=JSON.parse(readFileSync(join(dir,'h0d-shared.lock.json'),'utf8'));
  if(!/^[a-f0-9]{40}$/.test(lock.commit)||lock.repository!=='freeberserk/H0D-Shared'||lock.format!==1||!Array.isArray(lock.files))throw Error('Invalid lock');
  const paths=files(dir).filter(p=>p!=='h0d-shared.lock.json');
  if(JSON.stringify(paths)!==JSON.stringify(lock.files.map(f=>f.path)))throw Error('Missing or extra vendor files');
  for(const f of lock.files)if(sha256(readFileSync(join(dir,f.path)))!==f.sha256)throw Error('Hash mismatch: '+f.path);
  if(JSON.parse(readFileSync(join(dir,'package.json'),'utf8')).version!==lock.version)throw Error('Version mismatch');
  return lock;
}
function sync(repo,commit,target){
  if(!/^[a-f0-9]{40}$/.test(commit))throw Error('Full immutable commit SHA required');
  if(git(repo,['rev-parse',commit+'^{commit}']).toString().trim()!==commit)throw Error('Not a commit');
  const records=git(repo,['ls-tree','-r','-z',commit,'src','schemas','package.json']).toString().split('\0').filter(Boolean);
  const parent=dirname(target);mkdirSync(parent,{recursive:true});
  const stage=mkdtempSync(join(parent,'.h0d-vendor-'));let old=null;
  try{
    for(const row of records){const m=/^(100644|100755) blob ([a-f0-9]{40})\t((?:src|schemas)\/[A-Za-z0-9_./-]+|package\.json)$/.exec(row);if(!m||m[3].split('/').some(s=>s==='..'||s==='.'||!s))throw Error('Unexpected tree entry: '+row);
      const p=join(stage,m[3]);mkdirSync(dirname(p),{recursive:true});writeFileSync(p,git(repo,['cat-file','blob',m[2]]));}
    const paths=files(stage);if(!paths.includes('src/index.mjs')||!paths.includes('package.json')||!paths.some(p=>p.startsWith('schemas/')))throw Error('Incomplete library');
    const lock={format:1,repository:'freeberserk/H0D-Shared',commit,version:JSON.parse(readFileSync(join(stage,'package.json'),'utf8')).version,files:paths.map(path=>({path,sha256:sha256(readFileSync(join(stage,path)))}))};
    writeFileSync(join(stage,'h0d-shared.lock.json'),JSON.stringify(lock,null,2)+'\n');verify(stage);
    if(existsSync(target)){verify(target);old=mkdtempSync(join(parent,'.h0d-old-'));renameSync(target,join(old,'previous'));}
    try{renameSync(stage,target);}catch(err){if(old)renameSync(join(old,'previous'),target);throw err;}
    if(old)rmSync(old,{recursive:true,force:true});return lock;
  }finally{if(existsSync(stage))rmSync(stage,{recursive:true,force:true});}
}
const [mode,...args]=process.argv.slice(2);
try{let lock;if(mode==='verify'&&args.length===1)lock=verify(resolve(args[0]));else if(mode==='sync'&&args.length===3&&basename(resolve(args[2]))==='h0d-shared')lock=sync(resolve(args[0]),args[1],resolve(args[2]));else throw Error('Usage: vendor.mjs sync REPO FULL_SHA TARGET/h0d-shared | verify TARGET');console.log(`${lock.version} ${lock.commit}: ${lock.files.length} files verified`);}catch(err){console.error(err.message);process.exitCode=1;}
