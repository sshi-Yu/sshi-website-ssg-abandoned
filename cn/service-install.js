const Service = require('node-windows').Service;
const path = require('path');

const svc = new Service({
    name: 'Node_Service_CN',
    description: 'auto generate',
    script: path.resolve(__dirname, 'build.js'),
});

svc.on('install', () => {
    console.log('Service installed.');
    svc.start();
});

svc.on('uninstall', () => {
    console.log('Service uninstalled.');
    process.exit()
});

const command = process.argv[2];
if (command === 'install') {
    svc.install();
} else if (command === 'uninstall') {
    svc.uninstall();
} else {
    console.log('Invalid command. Please use "install" or "uninstall".');
}