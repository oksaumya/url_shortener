const express = require('express');
const router = express.Router();
const URL = require('../models/url');
const {handleGenerateNewShortUrl,handleGetUrlAnalytics} = require('../controllers/url');


router.post('/',handleGenerateNewShortUrl)
router.get('/analytics/:shortId',handleGetUrlAnalytics);

module.exports = router;