const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '../src');

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else {
      if (file.endsWith('.tsx') || file.endsWith('.ts')) {
        results.push(file);
      }
    }
  });
  return results;
}

const files = walk(srcDir);
let changedFiles = 0;

const searchStr = 'transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)]';
const replaceStr = 'transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] dark:hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.4)] active:translate-y-0 active:scale-[0.99] active:shadow-[0_8px_15px_-3px_rgba(0,0,0,0.1)] dark:active:shadow-[0_8px_15px_-3px_rgba(0,0,0,0.3)]';

files.forEach(file => {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes(searchStr)) {
    const newContent = content.split(searchStr).join(replaceStr);
    fs.writeFileSync(file, newContent, 'utf8');
    changedFiles++;
    console.log(`Updated ${path.basename(file)}`);
  }
});

console.log(`Updated ${changedFiles} files successfully.`);
