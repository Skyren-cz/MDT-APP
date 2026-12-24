// Na Linuxu bez wine nejde přepsat ikonu v .exe; použijeme předem upravené .exe (ikona + název) se stejnou verzí Electronu.
const fs = require('fs');
const path = require('path');
exports.default = async function (context) {
    if (context.electronPlatformName !== 'win32') return;
    const src = path.join(__dirname, 'RedLine MDT APP.exe');
    if (!fs.existsSync(src)) return;      // na Windows se ikona nastaví normálně
    fs.copyFileSync(src, path.join(context.appOutDir, 'RedLine MDT APP.exe'));
};
