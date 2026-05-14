const express = require("express");
const mongoose = require("mongoose");
const shortid = require("shortid");
const path = require("path");

const app = express(); 

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// MongoDB connect
mongoose.connect("mongodb://127.0.0.1:27017/urlShortener")
.then(() => console.log("DB Connected"))
.catch(err => console.log(err));

// Schema
const urlSchema = new mongoose.Schema({
  originalUrl: String,
  shortCode: String
});

const Url = mongoose.model("Url", urlSchema);

// API: Short URL create
app.post("/shorten", async (req, res) => {
  const { originalUrl } = req.body;

  const shortCode = shortid.generate();

  const newUrl = new Url({
    originalUrl,
    shortCode
  });

  await newUrl.save();

  res.json({
    shortUrl: `http://localhost:3000/${shortCode}`
  });
});

// Redirect API
app.get("/:code", async (req, res) => {
  const url = await Url.findOne({ shortCode: req.params.code });

  if (url) {
    return res.redirect(url.originalUrl);
  } else {
    return res.send("URL not found");
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));