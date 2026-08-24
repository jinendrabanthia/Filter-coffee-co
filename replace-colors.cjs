const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

const replacements = {
  // Blacks/Dark colors -> Hazy light cyan
  '#111110': '#eef5f6',
  '#1c1c1a': '#dce7e9',
  '#0d1a18': '#c5d8da',
  '#0d0d0c': '#eef5f6',
  '#0A0A0A': '#eef5f6',
  '#0a0a0a': '#eef5f6',
  '#1C1C1C': '#dce7e9',
  '#1c1c1c': '#dce7e9',
  
  // Neon Orange -> Cyan
  '#ff7a45': '#0891b2',
  '#FF7A45': '#0891b2',
  
  // Neon Teal -> Sky Blue
  '#2dd4bf': '#0ea5e9',
  '#2DD4BF': '#0ea5e9',
  
  // Cream/White -> Dark Slate Gray
  '#f2ede8': '#1e293b',
  '#F2EDE8': '#1e293b',
  '#F7F4E3': '#1e293b',
  '#f7f4e3': '#1e293b',
  
  // Muted Gray -> Muted Slate
  '#888880': '#475569',
};

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.css') || fullPath.endsWith('.js')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let originalContent = content;
      
      for (const [oldColor, newColor] of Object.entries(replacements)) {
        // Use a global regex to replace all instances of the color
        const regex = new RegExp(oldColor, 'g');
        content = content.replace(regex, newColor);
      }
      
      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated: ${fullPath}`);
      }
    }
  }
}

processDirectory(srcDir);
console.log('Color replacement complete.');
