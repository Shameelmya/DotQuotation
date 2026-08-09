const fs = require('fs');

try {
    const sigBase64 = fs.readFileSync('signmsk.png', 'base64');
    let html = fs.readFileSync('index.html', 'utf8');
    
    // Check if signature already exists
    if (html.includes('alt="Signature"')) {
        console.log("Signature already embedded.");
        process.exit(0);
    }
    
    const sigHtml = `
                        <div class="signatory-box" style="position: relative;">
                            <img src="data:image/png;base64,${sigBase64}" style="width: 140px; position: absolute; top: -55px; left: 50%; transform: translateX(-50%); mix-blend-mode: multiply;" alt="Signature">`;
                            
    html = html.replace('<div class="signatory-box">', sigHtml);
    
    fs.writeFileSync('index.html', html, 'utf8');
    console.log("Signature successfully embedded as base64 in index.html!");
} catch (e) {
    console.error("Error embedding signature:", e.message);
}
