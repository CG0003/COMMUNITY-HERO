const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'src');

const oldGlass = "bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] dark:hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.4)] active:translate-y-0 active:scale-[0.99] active:shadow-[0_8px_15px_-3px_rgba(0,0,0,0.1)] dark:active:shadow-[0_8px_15px_-3px_rgba(0,0,0,0.3)] hover:bg-white/80 dark:hover:bg-slate-900/80 border border-white/40 dark:border-slate-700/50";

const oldGlassInteractive = "bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.2)] dark:hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.4)] active:translate-y-0 active:scale-[0.99] active:shadow-[0_8px_15px_-3px_rgba(0,0,0,0.1)] dark:active:shadow-[0_8px_15px_-3px_rgba(0,0,0,0.3)] hover:bg-white/80 dark:hover:bg-slate-900/80";

function replaceInDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceInDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Attempt to replace the large block WITH borders
      content = content.replace(new RegExp(oldGlass.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), 'hyper-glass-interactive');
      // Attempt to replace the large block WITHOUT borders
      content = content.replace(new RegExp(oldGlassInteractive.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), 'hyper-glass-interactive');
      
      // Also catch random occurrences of old glass styles in navbar / etc.
      content = content.replace(/bg-white\/60 dark:bg-slate-900\/60 backdrop-blur-xl/g, 'hyper-glass');

      fs.writeFileSync(fullPath, content, 'utf8');
    }
  }
}

replaceInDir(srcDir);
console.log('Hyper-glass applied successfully!');
