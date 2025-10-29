class BookFinder {
    constructor() {
        this.initializeElements();
        this.bindEvents();
    }

    initializeElements() {
        this.searchInput = document.getElementById('searchInput');
        this.searchBtn = document.getElementById('searchBtn');
        this.moodInput = document.getElementById('moodInput');
        this.moodBtn = document.getElementById('moodBtn');
        this.loading = document.getElementById('loading');
        this.results = document.getElementById('results');
        this.modal = document.getElementById('bookModal');
        this.modalContent = document.getElementById('bookDetails');
        this.closeBtn = document.querySelector('.close');
    }

    bindEvents() {
        this.searchBtn.addEventListener('click', () => this.searchBooks());
        this.moodBtn.addEventListener('click', () => this.getMoodSuggestions());
        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.searchBooks();
        });
        this.moodInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.getMoodSuggestions();
        });
        this.closeBtn.addEventListener('click', () => this.closeModal());
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.closeModal();
        });
    }

    async searchBooks() {
        const query = this.searchInput.value.trim();
        if (!query) return;

        this.showLoading();
        try {
            const response = await fetch(`/api/books/search?q=${encodeURIComponent(query)}`);
            const books = await response.json();
            this.displayBooks(books);
        } catch (error) {
            this.showError('Failed to search books');
        }
        this.hideLoading();
    }

    async getMoodSuggestions() {
        const mood = this.moodInput.value.trim();
        if (!mood) return;

        this.showLoading();
        try {
            const response = await fetch('/api/books/mood-suggestions', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ mood })
            });
            const data = await response.json();
            this.displayMoodSuggestions(data.suggestions, mood);
        } catch (error) {
            this.showError('Failed to get mood suggestions');
        }
        this.hideLoading();
    }

    displayBooks(books) {
        if (!books.length) {
            this.results.innerHTML = '<p style="text-align: center; color: white; font-size: 18px;">No books found. Try a different search term.</p>';
            return;
        }

        this.results.innerHTML = books.map(book => `
            <div class="book-card" onclick="bookFinder.showBookDetails('${book.id}', ${JSON.stringify(book).replace(/"/g, '&quot;')})">
                <img src="${book.thumbnail || 'https://via.placeholder.com/128x192?text=No+Cover'}" 
                     alt="${book.title}" class="book-cover">
                <div class="book-title">${book.title}</div>
                <div class="book-author">${book.authors?.join(', ') || 'Unknown Author'}</div>
                <div class="book-description">${book.description || 'No description available.'}</div>
            </div>
        `).join('');
    }

    displayMoodSuggestions(suggestions, mood) {
        this.results.innerHTML = `
            <div style="grid-column: 1 / -1; background: white; padding: 20px; border-radius: 15px; text-align: center;">
                <h3>📖 Books for when you're feeling "${mood}"</h3>
                <div style="margin-top: 15px;">
                    ${suggestions.map(book => `<p style="margin: 10px 0; font-size: 16px;">• ${book}</p>`).join('')}
                </div>
                <p style="margin-top: 15px; color: #667eea; font-style: italic;">✨ AI-powered recommendations</p>
            </div>
        `;
    }

    async showBookDetails(bookId, book) {
        this.modalContent.innerHTML = `
            <img src="${book.thumbnail || 'https://via.placeholder.com/150x200?text=No+Cover'}" 
                 alt="${book.title}" class="book-detail-cover">
            <h2>${book.title}</h2>
            <p><strong>Author(s):</strong> ${book.authors?.join(', ') || 'Unknown'}</p>
            <p><strong>Published:</strong> ${book.publishedDate || 'Unknown'}</p>
            <p><strong>Publisher:</strong> ${book.publisher || 'Unknown'}</p>
            <p><strong>Pages:</strong> ${book.pageCount || 'Unknown'}</p>
            
            <div class="ai-section">
                <h4>🤖 AI Summary</h4>
                <div id="aiSummary">Generating AI summary...</div>
            </div>
            
            <div class="ai-section">
                <h4>📚 Similar Books (AI Recommendations)</h4>
                <div id="aiRecommendations">Getting recommendations...</div>
            </div>
            
            <p><strong>Description:</strong></p>
            <p>${book.description || 'No description available.'}</p>
            
            ${book.previewLink ? `<p><a href="${book.previewLink}" target="_blank" style="color: #667eea;">📖 Preview Book</a></p>` : ''}
        `;
        
        this.modal.classList.remove('hidden');
        
        // Load AI features
        this.loadAISummary(book);
        this.loadAIRecommendations(book);
    }

    async loadAISummary(book) {
        try {
            const response = await fetch('/api/books/summary', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    title: book.title, 
                    description: book.description 
                })
            });
            const data = await response.json();
            document.getElementById('aiSummary').innerHTML = data.summary;
        } catch (error) {
            document.getElementById('aiSummary').innerHTML = 'AI summary unavailable.';
        }
    }

    async loadAIRecommendations(book) {
        try {
            const response = await fetch('/api/books/recommendations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    title: book.title, 
                    authors: book.authors 
                })
            });
            const data = await response.json();
            document.getElementById('aiRecommendations').innerHTML = 
                data.recommendations.map(rec => `<p>• ${rec}</p>`).join('');
        } catch (error) {
            document.getElementById('aiRecommendations').innerHTML = 'Recommendations unavailable.';
        }
    }

    closeModal() {
        this.modal.classList.add('hidden');
    }

    showLoading() {
        this.loading.classList.remove('hidden');
    }

    hideLoading() {
        this.loading.classList.add('hidden');
    }

    showError(message) {
        this.results.innerHTML = `<p style="text-align: center; color: white; font-size: 18px;">❌ ${message}</p>`;
    }
}

// Initialize the app
const bookFinder = new BookFinder();