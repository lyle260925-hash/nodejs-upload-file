let http = require("http");
let url = require("url");
let fs = require("fs");
let formidable = require("formidable");
let path = require("path");

let server = http.createServer((req, res) => {
    if (req.url == "/upload" && req.method.toLowerCase() == "post") {
        let form = new formidable.IncomingForm();

        form.uploadDir = "uploads/";
         form.keepExtensions = true; 

        form.parse(req, (err, fields, files) => {
        let file = files.file[0];
        let tmpPath = file.filepath;
        let newPath = path.join(form.uploadDir, file.originalFilename);

            fs.rename(tmpPath, newPath, (err) => {
                if (err) {
                    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
                    res.end("Lỗi upload");
                    return;
                }
                res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
                res.end("Upload thành công");
            });
        });

        return; 
    }
    let urlData = url.parse(req.url, true);
    let fileName = "./views" + urlData.pathname;

    if (urlData.pathname === "/") {
        fileName = "./views/master.html";
    }

    fs.readFile(fileName, (err, data) => {
        if (err) {
            res.writeHead(404, {"Content-Type": "text/html;  charset=utf-8"});
            res.write("404 Not Found");
            return res.end();
        }
        res.writeHead(200, {"Content-Type": "text/html;  charset=utf-8"});
        res.write(data);
        return res.end();
    });
});

server.listen(8017, "localhost", () => {
    console.log("Running at http://localhost:8017");
});