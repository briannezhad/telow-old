const express = require('express');
const app = express();
const port = process.env.PORT || 5001;
const puppeteer = require('puppeteer');
const cors = require('cors');

app.use(cors()); // Enable CORS

app.get('/screenshot', async (req, res) => {
  const { url } = req.query;

  if (!url) {
    return res.status(400).json({ error: 'URL parameter is required' });
  }

  try {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    console.log(browser)
    await page.goto(url);
    const screenshot = await page.screenshot();
    const dataUrl = `data:image/png;base64,${screenshot.toString('base64')}`;
    await browser.close();
    res.json({ image: dataUrl });
  } catch (error) {
    res.status(500).json({ error: error });
  }
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});