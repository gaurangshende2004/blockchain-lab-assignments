const express = require("express");
const multer = require("multer");
const cors = require("cors");

const app = express();

// ✅ allow frontend to talk to backend
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ important: store file in memory
const upload = multer({ storage: multer.memoryStorage() });

app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const formData = new FormData();
    formData.append("file", new Blob([req.file.buffer]), req.file.originalname);

    const response = await fetch("https://api.pinata.cloud/pinning/pinFileToIPFS", {
      method: "POST",
      headers: {
        pinata_api_key: "a30fd00fb127a4a9b41a",
        pinata_secret_api_key: "d771d9b74c154cac2739101c21b50f0d96532b8468af6b87c8bc0fb33ae26514"
      },
      body: formData
    });

    const result = await response.json();
    console.log("PINATA RESULT:", result);

    res.json(result);

  } catch (err) {
    console.error("SERVER ERROR:", err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});