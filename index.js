const express = require("express");
const path = require("path");
const multer = require("multer");

const app = express();
const PORT = 8000;
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    return cb(null, path.join(__dirname, "uploads"));
  },
  filename: function (req, file, cb) {
    return cb(null, `${Date.now()}-${path.basename(file.originalname)}`);
  },
});

const upload = multer({ storage });

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({extended : false}));

app.get("/", (req, res) => {
  return res.render("home");
});


app.post("/upload", upload.single("profile-image"), (req, res) => {
    res.render("home");
})

app.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}`);
});
