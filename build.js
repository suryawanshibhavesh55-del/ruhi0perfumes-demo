const fs = require('fs');
const path = require('path');

function copyFolderRecursive(from, to) {
  if (!fs.existsSync(to)) {
    fs.mkdirSync(to, { recursive: true });
  }
  const elements = fs.readdirSync(from);
  elements.forEach(element => {
    const srcPath = path.join(from, element);
    const destPath = path.join(to, element);
    const stat = fs.lstatSync(srcPath);
    if (stat.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    } else if (stat.isDirectory()) {
      copyFolderRecursive(srcPath, destPath);
    }
  });
}

const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Copy primary static files
['index.html', 'style.css', 'app.js', 'server.ps1'].forEach(file => {
  const src = path.join(__dirname, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(distDir, file));
  }
});

// Copy assets folders
['assets', 'public'].forEach(folder => {
  const srcFolder = path.join(__dirname, folder);
  if (fs.existsSync(srcFolder)) {
    copyFolderRecursive(srcFolder, path.join(distDir, folder));
  }
});

console.log('RUHI Perfumes build completed successfully! dist/index.html is ready.');
