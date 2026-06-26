const pkg = require('./node_modules/react-fast-marquee/package.json');
console.log('main:', pkg.main);
console.log('module:', pkg.module);
console.log('exports:', JSON.stringify(pkg.exports, null, 2));
