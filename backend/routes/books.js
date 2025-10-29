const express = require('express');
const axios = require('axios');
const openaiService = require('../services/openaiService');

const router = express.Router();

// Search books
router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    const response = await axios.get(`https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(q)}&maxResults=10`);
    
    const books = response.data.items?.map(item => ({
      id: item.id,
      title: item.volumeInfo.title,
      authors: item.volumeInfo.authors,
      description: item.volumeInfo.description,
      thumbnail: item.volumeInfo.imageLinks?.thumbnail,
      publishedDate: item.volumeInfo.publishedDate,
      publisher: item.volumeInfo.publisher,
      pageCount: item.volumeInfo.pageCount,
      previewLink: item.volumeInfo.previewLink
    })) || [];

    res.json(books);
  } catch (error) {
    res.status(500).json({ error: 'Failed to search books' });
  }
});

// Get book summary using AI
router.post('/summary', async (req, res) => {
  try {
    const { title, description } = req.body;
    const summary = await openaiService.generateSummary(title, description);
    res.json({ summary });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate summary' });
  }
});

// Get book recommendations using AI
router.post('/recommendations', async (req, res) => {
  try {
    const { title, authors } = req.body;
    const recommendations = await openaiService.getRecommendations(title, authors);
    res.json({ recommendations });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get recommendations' });
  }
});

// Get mood-based suggestions
router.post('/mood-suggestions', async (req, res) => {
  try {
    const { mood } = req.body;
    const suggestions = await openaiService.getMoodBasedSuggestions(mood);
    res.json({ suggestions });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get mood-based suggestions' });
  }
});

module.exports = router;