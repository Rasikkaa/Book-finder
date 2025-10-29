# 📚 Book Finder - AI-Powered Book Discovery

A modern web application that helps users discover books using the Google Books API with AI-powered insights and recommendations.

## ✨ Features

- **Book Search**: Search for books by title, author, or keyword
- **AI-Generated Summaries**: Get concise, AI-powered book summaries
- **Smart Recommendations**: Receive personalized book suggestions based on your interests
- **Mood-Based Discovery**: Find books that match your current mood
- **Detailed Book Information**: View comprehensive book details including cover, description, author, and publication info

## 🚀 Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js + Express.js
- **APIs**: Google Books API, OpenAI API (optional)
- **Styling**: Modern CSS with responsive design

## 📦 Installation

1. **Clone and navigate to the project**:
   ```bash
   cd book-finder
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Optional - Add OpenAI API Key**:
   - Create a `.env` file (already created)
   - Add your OpenAI API key: `OPENAI_API_KEY=your_key_here`
   - The app works without this using fallback AI responses

4. **Start the server**:
   ```bash
   npm start
   ```

5. **Open your browser**:
   Navigate to `http://localhost:3000`

## 🎯 How to Use

### Basic Search
1. Enter a book title, author name, or keyword in the search bar
2. Click "Search" or press Enter
3. Browse through the results and click any book for detailed information

### AI Features
- **AI Summary**: Click on any book to see an AI-generated summary
- **Recommendations**: View AI-suggested similar books in the book details
- **Mood Search**: Enter how you're feeling (e.g., "adventurous", "romantic") to get mood-based book suggestions

## 🤖 LLM Integration

This app demonstrates LLM usage in three ways:

1. **Book Summarization**: AI generates concise 3-line summaries of books
2. **Recommendation Engine**: AI suggests similar books based on title and author
3. **Mood-Based Suggestions**: AI recommends books based on user's emotional state

**Note**: The app includes fallback responses, so it works perfectly even without an OpenAI API key for demo purposes.

## 📁 Project Structure

```
book-finder/
├── backend/
│   ├── server.js              # Express server
│   ├── routes/
│   │   └── books.js           # Book API routes
│   └── services/
│       └── openaiService.js   # AI service integration
├── frontend/
│   ├── index.html             # Main HTML page
│   ├── style.css              # Styling
│   └── script.js              # Frontend JavaScript
├── package.json               # Dependencies
├── .env                       # Environment variables
└── README.md                  # Documentation
```

## 🎬 Demo Features to Highlight

1. **Search Functionality**: Show searching for popular books like "Harry Potter"
2. **AI Summary**: Demonstrate the AI-generated book summaries
3. **Recommendations**: Show how AI suggests similar books
4. **Mood Search**: Try different moods like "mysterious", "adventurous", "romantic"
5. **Responsive Design**: Show the app working on different screen sizes

## 🔧 Development

For development with auto-restart:
```bash
npm run dev
```

## 📝 API Endpoints

- `GET /api/books/search?q=query` - Search books
- `POST /api/books/summary` - Generate AI summary
- `POST /api/books/recommendations` - Get AI recommendations  
- `POST /api/books/mood-suggestions` - Get mood-based suggestions

## 🌟 Key Highlights

- **No API Key Required**: Works out of the box with intelligent fallbacks
- **Modern UI**: Clean, responsive design with smooth animations
- **AI Integration**: Demonstrates practical LLM usage in web applications
- **Production Ready**: Proper error handling and loading states
- **Scalable Architecture**: Clean separation of concerns

Perfect for showcasing full-stack development skills with modern AI integration!