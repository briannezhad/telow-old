const express = require('express');
const app = express();
const puppeteer = require('puppeteer');
const cors = require('cors');

app.use(cors()); // Enable CORS

app.get('/screenshot', async (req, res) => {
  const { url } = req.query;

  if (!url) {
    return res.status(400).json({ error: 'URL parameter is required' });
  }
  

  try {
    const browser = await puppeteer.launch({
      headless: 'new',
      args: ['--no-sandbox']
    });
    const page = await browser.newPage();
    await page.goto(url);
    const screenshot = await page.screenshot();
    const dataUrl = `data:image/png;base64,${screenshot.toString('base64')}`;
    await browser.close();
    res.json({ image: dataUrl });
  } catch (error) {
    console.error('ISSUE', error)
    res.status(500).json({ error: error });
  }
});

app.listen(5001, () => {
  console.log(`Server is running on port 5001`);
});