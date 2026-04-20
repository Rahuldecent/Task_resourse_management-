const express = require("express");
const upload = require("../middleware/upload.middleware");

const router = express.Router();
router.post("/", upload.single("file"), (req, res) => {
  const fileUrl = `${req.protocol}://${req.get("host")}/${req.file.path}`;

  res.status(200).json({
    success: true,
    file: req.file,
    url: fileUrl,
  });
});

module.exports = router;