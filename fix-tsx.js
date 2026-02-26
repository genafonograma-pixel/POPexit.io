const fs = require('fs');

const files = [
    'components/popup-builder/builder-layout.tsx',
    'components/popup-builder/left-panel.tsx',
    'components/popup-builder/popup-preview.tsx',
    'components/popup-builder/targeting-tab.tsx'
];

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    content = content.replace(/\\`/g, '`');
    content = content.replace(/\\\${/g, '${');
    content = content.replace(/<\/div[ ]+>/g, '</div>');
    content = content.replace(/<\/header[ ]+>/g, '</header>');
    fs.writeFileSync(file, content);
});
console.log('Fixed TSX syntax');
