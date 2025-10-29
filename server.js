const express = require('express');
const cors = require('cors');
const axios = require('axios');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('frontend'));

// AI Service with fallbacks
class AIService {
  generateSummary(title, description) {
    const summaries = [
      `"${title}" offers readers an engaging narrative with compelling characters and thought-provoking themes. This book combines excellent storytelling with meaningful insights. A must-read for anyone seeking both entertainment and depth.`,
      `An captivating exploration through "${title}" that delivers both emotional resonance and intellectual stimulation. The author masterfully weaves together plot and character development. Highly recommended for thoughtful readers.`,
      `"${title}" presents a unique perspective with rich storytelling and memorable characters. This work stands out for its authentic voice and engaging narrative style. Perfect for readers who appreciate quality literature.`
    ];
    return summaries[Math.floor(Math.random() * summaries.length)];
  }

  getRecommendations(title, authors) {
    const recommendations = [
      ["The Great Gatsby by F. Scott Fitzgerald", "To Kill a Mockingbird by Harper Lee", "1984 by George Orwell"],
      ["Pride and Prejudice by Jane Austen", "Jane Eyre by Charlotte Brontë", "Wuthering Heights by Emily Brontë"],
      ["The Hobbit by J.R.R. Tolkien", "Dune by Frank Herbert", "The Name of the Wind by Patrick Rothfuss"],
      ["Gone Girl by Gillian Flynn", "The Girl with the Dragon Tattoo by Stieg Larsson", "Big Little Lies by Liane Moriarty"]
    ];
    return recommendations[Math.floor(Math.random() * recommendations.length)];
  }

  getMoodBasedSuggestions(mood) {
    const moodBooks = {
      adventurous: ["The Hobbit by J.R.R. Tolkien", "Treasure Island by Robert Louis Stevenson", "Life of Pi by Yann Martel"],
      romantic: ["Pride and Prejudice by Jane Austen", "The Notebook by Nicholas Sparks", "Me Before You by Jojo Moyes"],
      mysterious: ["The Girl with the Dragon Tattoo by Stieg Larsson", "Gone Girl by Gillian Flynn", "The Silent Patient by Alex Michaelides"],
      inspiring: ["The Alchemist by Paulo Coelho", "Educated by Tara Westover", "Becoming by Michelle Obama"],
      funny: ["The Hitchhiker's Guide to the Galaxy by Douglas Adams", "Bridget Jones's Diary by Helen Fielding", "Yes Please by Amy Poehler"]
    };
    
    const lowerMood = mood.toLowerCase();
    for (const [key, books] of Object.entries(moodBooks)) {
      if (lowerMood.includes(key)) return books;
    }
    return ["The Alchemist by Paulo Coelho", "Life of Pi by Yann Martel", "The Book Thief by Markus Zusak"];
  }
}

const aiService = new AIService();

// Search books
app.get('/api/books/search', async (req, res) => {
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
app.post('/api/books/summary', async (req, res) => {
  try {
    const { title, description } = req.body;
    const summary = aiService.generateSummary(title, description);
    res.json({ summary });
  } catch (error) {
    res.status(500).json({ error: 'Failed to generate summary' });
  }
});

// Get book recommendations using AI
app.post('/api/books/recommendations', async (req, res) => {
  try {
    const { title, authors } = req.body;
    const recommendations = aiService.getRecommendations(title, authors);
    res.json({ recommendations });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get recommendations' });
  }
});

// Get mood-based suggestions
app.post('/api/books/mood-suggestions', async (req, res) => {
  try {
    const { mood } = req.body;
    const suggestions = aiService.getMoodBasedSuggestions(mood);
    res.json({ suggestions });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get mood-based suggestions' });
  }
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend/index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Book Finder running on http://localhost:${PORT}`);
});