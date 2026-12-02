import {mkdir,copyFile,rm} from 'node:fs/promises';
const dest=new URL('../dist/',import.meta.url);
await rm(dest,{recursive:true,force:true});await mkdir(dest,{recursive:true});
for(const file of ['index.html','styles.css','app.js','engine.js','questions.json','questions-v2.json','questions-v3.json','questions-v4.json','questions-v5.json','icon.svg','.nojekyll']){
  await copyFile(new URL('../'+file,import.meta.url),new URL(file,dest));
}
await mkdir(new URL('assets/',dest),{recursive:true});
for(const file of ['pdf-q249-a.png','pdf-q249-b.png','pdf-q249-c.png','pdf-q249-d.png','pdf-q42-yaml.jpg','pdf-q72-context.png','pdf-q94-status.jpg']){
  await copyFile(new URL('../assets/'+file,import.meta.url),new URL('assets/'+file,dest));
}
console.log('Packaged all five practice sets and their required images in dist/.');
