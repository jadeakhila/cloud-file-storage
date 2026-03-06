const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");

const app = express();

app.use(cors());

/* allow browser to access uploaded files */
app.use("/uploads", express.static("uploads"));

/* storage configuration */
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});

const upload = multer({ storage: storage });

/* upload API */
app.post("/upload", upload.single("file"), (req, res) => {
  res.send("File uploaded successfully");
});

/* get file list */
app.get("/files", (req, res) => {
  fs.readdir("uploads", (err, files) => {
    if (err) return res.status(500).json({ error: "Cannot read files" });
    res.json(files);
  });
});

/* download API */
app.get("/download/:name", (req, res) => {
  const filePath = `uploads/${req.params.name}`;
  res.download(filePath);
});

/* delete API */
app.delete("/delete/:name", (req, res) => {
  const filePath = `uploads/${req.params.name}`;

  fs.unlink(filePath, (err) => {
    if (err) return res.status(500).json({ error: "Delete failed" });

    res.send("File deleted successfully");
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});