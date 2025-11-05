const {nanoid} = require('nanoid');
const URL = require('../models/url');

async function handleGenerateNewShortUrl(req, res) {
    const body = req.body;
    if (!body.url) return res.status(400).json({error: 'URL is required'});
    const shortId = nanoid(8);
    
    await URL.create({
      shortId,
      redirectURL: body.url,
      visitedHistory: []
    });
    res.status(201).json({id:shortId});
};

async function handleGetUrlAnalytics(req, res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({shortId});
    if (!result) return res.status(404).json({error: 'Short URL not found'});
    res.status(200).json({
        totalClicks: result.visitHistory.length,
        analytics: result.visitHistory
    });
}

module.exports = {
    handleGenerateNewShortUrl,
    handleGetUrlAnalytics
};