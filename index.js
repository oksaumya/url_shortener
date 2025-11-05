const express = require('express');
const URL = require('./models/url');
const {connectDB} = require('./connect');
const urlRoutes = require('./routes/url');
const app = express();
const port = 3000;

connectDB('mongodb://localhost:27017/url_shortener')
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((err) => {
    console.error('Failed to connect to MongoDB', err);
});

app.use(express.json());
app.use('/url', urlRoutes);

app.get('/:shortId', async (req, res) => {
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate(
        {shortId},
        {$push: {visitHistory: {timestamp: Date.now()}}},
    );
    res.redirect(entry.redirectURL);
});








app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});