const fs = require('fs');
let css = fs.readFileSync('src/app/globals.css', 'utf8');

css = css.replace(
    /\.pbp-heading\s*\{([\s\S]*?)color:\s*#050506;/,
    '.pbp-heading {$1color: #ffffff;'
);

css = css.replace(
    /\.pbp-description\s*\{([\s\S]*?)color:\s*#1A1A1A;/,
    '.pbp-description {$1color: #ffffff;'
);

fs.writeFileSync('src/app/globals.css', css);
console.log("Success updating pbp heading and description colors!");
