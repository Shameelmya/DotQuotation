const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const b64 = fs.readFileSync('base64.txt', 'utf8');
const updatedHtml = html.replace('src="logo.jpg"', 'src="data:image/jpeg;base64,' + b64 + '"');
fs.writeFileSync('index.html', updatedHtml, 'utf8');
console.log("Updated index.html");
