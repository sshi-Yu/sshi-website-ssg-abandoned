const http = require("http")
const {
    execFile
} = require('child_process');
const path = require("path")
const fs = require("fs")

let timer;
let packing = false
const server = http.createServer((req, res) => {
    return new Promise((resolve, reject) => {
        res.setHeader('Access-Control-Allow-Origin', '*'); // 允许所有源跨域访问
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS'); // 允许的请求方法
        res.setHeader('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept'); // 允许的请求头

        if (packing) {
            res.statusCode = 429
            res.end("too many requests, please wait a while")
            return
        }

        res.writeHead(200, {
            'Content-Type': 'text/event-stream;charset=utf-8',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive'
        });
        packing = true
        const command = path.resolve(__dirname, "./generate.cmd");
        //if (timer) clearTimeout(timer)
        res.write("data:正在执行 packing 命令...\n\n")

        const maxBuffer = 10 * 1024 * 1024;

        timer = setInterval(() => {
            res.write("data:packing......\n\n");
        }, 1500)

        execFile(command, {
            maxBuffer
        }, (error, stdout, stderr) => {
            clearInterval(timer)
            if (error) {
                // console.log(`命令 ${command} 的错误输出----------------->: ${error.message}`);
                res.write("data:" + error.message)
                packing = false
                res.end("packing failed!!!!!");
                reject()
            } else {
                // console.log(`命令 ${command} 的输出----------------------->: ${stdout}`);
                packing = false
                res.write("data:packing success...\n");
            }

            res.write("data:copy files to target dir...\n")
            copyFolderSync(path.resolve(__dirname, "./.output/public"), target, res)
            resolve()
        });

    }).then(() => {
        packing = false
        res.end("data:done.")
    }).catch((error) => {
        res.write("data:Error --> " + error.message)
        packing = false
        res.end("data:packing failed!!!!!\n");
    })
});

function copyFolderSync(source, target, res) {
    if (!fs.existsSync(target)) {
        res.write("data:create dir:" + target + "\n\n");
        fs.mkdirSync(target);
    } else {
        res.write("data:delete dir:" + target + "\n\n");
        deleteFolderSync(target, res);
        res.write("data:create dir:" + target + "\n\n");
        fs.mkdirSync(target);
    }

    const files = fs.readdirSync(source);

    if (Array.isArray(files)) {
        files.forEach((file) => {
            const sourcePath = path.join(source, file);
            const targetPath = path.join(target, file);
            if (fs.lstatSync(sourcePath).isDirectory()) {
                res.write(sourcePath + " -----> " + targetPath + "\n\n");
                copyFolderSync(sourcePath, targetPath, res);
            } else {
                res.write(sourcePath + " -----> " + targetPath + "\n\n");
                fs.copyFileSync(sourcePath, targetPath);
            }
        });
    }
}

function deleteFolderSync(folderPath, res) {
    if (fs.existsSync(folderPath)) {
        const files = fs.readdirSync(folderPath);

        files.forEach(file => {
            res.write("data:delete file ---> " + file + "\n\n")
            const currentPath = path.join(folderPath, file);

            if (fs.lstatSync(currentPath).isDirectory()) {
                deleteFolderSync(currentPath, res);
            } else {
                fs.unlinkSync(currentPath);
            }
        });

        fs.rmdirSync(folderPath);
    }
}

const port = 10991
const target = "C:\\nginx-1.24.0\\ssg-maxvision\\cn"
// const target = "D:\\my\\cn"
server.listen(port, () => {
    console.log(`服务器正在监听端口号 ${port}`);
});