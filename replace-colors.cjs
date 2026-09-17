const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

const replacements = {
  // Current Accents (Cyan/Blue) -> Fuchsia
  '#0891b2': '#D8125B',
  '#0891B2': '#D8125B',
  '#0ea5e9': '#F23F7E',
  '#0EA5E9': '#F23F7E',
  
  // Replace residual RGBA values in index.css (old orange/teal)
  'rgba\\(255, 122, 69,': 'rgba(216, 18, 91,',
  'rgba\\(45, 212, 191,': 'rgba(242, 63, 126,'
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
