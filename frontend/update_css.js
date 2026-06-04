const fs = require('fs');
let css = fs.readFileSync('src/app/globals.css', 'utf8');

// 1. git-heading
css = css.replace(
    /(\.git-heading\s*\{\s*[\s\S]*?font-size:\s*)[\s\S]*?(;)/,
    '$148px$2'
);

// 2. footer background
css = css.replace(/#3A493A/g, '#4A5E4A');

// 3. footer-bottom
css = css.replace(
    /\.footer-bottom\s*\{\s*background:\s*#4A5E4A;/,
    '.footer-bottom {\n    border-top: 1px solid rgba(255, 255, 255, 0.2);\n    background: #4A5E4A;'
);

// 4. pbp-section
css = css.replace(
    /\.pbp-section\s*\{\s*background-color:\s*#D5DCD0;[^;]*;\s*padding:\s*60px\s+24px;\s*color:\s*#050506;/,
    '.pbp-section {\n    background-color: #4A5E4A;\n    padding: 60px 24px;\n    color: #ffffff;'
);

// 5. pbp-image-wrapper
css = css.replace(
    /\.pbp-image-wrapper\s*\{\s*position:\s*relative;\s*width:\s*100%;\s*aspect-ratio:\s*4\/3;\s*border-radius:\s*16px;/,
    '.pbp-image-wrapper {\n    position: relative;\n    width: 100%;\n    aspect-ratio: 16/9;\n    border-radius: 8px;'
);

// 6. pbp-btn-primary
css = css.replace(
    /\.pbp-btn-primary\s*\{[\s\S]*?\}/,
    `.pbp-btn-primary {\n    display: inline-block;\n    background-color: #ffffff;\n    color: #4A5E4A;\n    padding: 10px 22px;\n    border-radius: 6px;\n    font-family: var(--font-body), "Noto Sans", sans-serif;\n    font-size: 14px;\n    font-weight: 600;\n    text-align: center;\n    text-transform: none;\n    letter-spacing: 0;\n    transition: all 0.3s ease;\n    border: 1.5px solid #ffffff;\n    text-decoration: none;\n}`
);

// 7. pbp-btn-outline
if (!css.includes('.pbp-btn-outline {')) {
    css += `\n\n.pbp-btn-outline {\n    display: inline-block;\n    color: #ffffff;\n    font-family: var(--font-body), "Noto Sans", sans-serif;\n    font-size: 14px;\n    font-weight: 500;\n    text-decoration: underline;\n    text-underline-offset: 4px;\n    transition: all 0.3s ease;\n}\n\n.pbp-btn-outline:hover {\n    opacity: 0.8;\n}\n`;
}

fs.writeFileSync('src/app/globals.css', css);
console.log("Success!");
