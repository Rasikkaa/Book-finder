const OpenAI = require('openai');

let openai = null;
if (process.env.OPENAI_API_KEY) {
  openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

class OpenAIService {
  async generateSummary(title, description) {
    if (!process.env.OPENAI_API_KEY) {
      // Fallback for demo purposes
      return `This is an AI-generated summary for "${title}". ${description ? description.substring(0, 200) + '...' : 'A compelling read that offers unique insights and engaging storytelling.'}`;
    }

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{
          role: "user",
          content: `Summarize this book in 3 engaging lines: Title: "${title}", Description: "${description}"`
        }],
        max_tokens: 150
      });

      return response.choices[0].message.content;
    } catch (error) {
      return `AI Summary for "${title}": A captivating book that offers readers an immersive experience with compelling characters and thought-provoking themes.`;
    }
  }

  async getRecommendations(title, authors) {
    if (!process.env.OPENAI_API_KEY) {
      return [
        "The Great Gatsby by F. Scott Fitzgerald",
        "To Kill a Mockingbird by Harper Lee", 
        "1984 by George Orwell"
      ];
    }

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{
          role: "user",
          content: `Suggest 3 similar books to "${title}" by ${authors?.join(', ')}. Return only the titles and authors in format "Title by Author".`
        }],
        max_tokens: 150
      });

      return response.choices[0].message.content.split('\n').filter(line => line.trim());
    } catch (error) {
      return ["Similar books recommendations unavailable"];
    }
  }

  async getMoodBasedSuggestions(mood) {
    if (!process.env.OPENAI_API_KEY) {
      const moodBooks = {
        adventurous: ["The Hobbit by J.R.R. Tolkien", "Treasure Island by Robert Louis Stevenson"],
        romantic: ["Pride and Prejudice by Jane Austen", "The Notebook by Nicholas Sparks"],
        mysterious: ["The Girl with the Dragon Tattoo by Stieg Larsson", "Gone Girl by Gillian Flynn"]
      };
      return moodBooks[mood.toLowerCase()] || ["The Alchemist by Paulo Coelho", "Life of Pi by Yann Martel"];
    }

    try {
      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [{
          role: "user",
          content: `Suggest 3 books for someone feeling "${mood}". Return only titles and authors in format "Title by Author".`
        }],
        max_tokens: 150
      });

      return response.choices[0].message.content.split('\n').filter(line => line.trim());
    } catch (error) {
      return ["Mood-based suggestions unavailable"];
    }
  }
}

module.exports = new OpenAIService();