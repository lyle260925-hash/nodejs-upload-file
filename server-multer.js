const express = require("express");
const multer = require("multer");

const app = express();

// cấu hình lưu file
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads");
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

 //upload nhiều file (tối đa 17)
const uploadManyFiles = multer({ storage: storage }).array("many-files", 17);

// route hiển thị form
app.get("/", (req, res) => {
    res.send(`
    <h2>Upload nhiều file</h2>
    <form action="/upload" method="post" enctype="multipart/form-data">
        <input type="file" name="many-files" multiple />
        <button type="submit">Upload</button>
    </form>
    `);
});

// route upload
app.post("/upload", (req, res) => {
    uploadManyFiles(req, res, (err) => {
        if (err) return res.send("Lỗi upload");
        res.send("<h3>Upload nhiều file thành công</h3>");
    });
});

app.listen(8017, () => {
    console.log("Server chạy tại http://localhost:8017");
});