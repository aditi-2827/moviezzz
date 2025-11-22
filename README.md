# 🎬 Moviezzz

A modern movie browsing app built with React, Vite, and The Movie Database (TMDB) API.
![Home Page](public/images/home.png)

## ✨ Features

- 🎬 Browse popular movies from TMDB
- 🔍 Real-time movie search
- 🎥 Detailed movie info with cast, trailers, and ratings
- ❤️ Save favorites (persisted in localStorage)
- 📱 Fully responsive design

### Movie Details
![Details](public/images/details.png)

### Favorites
![Favorites](public/images/favorites.png)

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## 📖 Usage

- **Browse**: View popular movies on the home page
- **Search**: Use the search bar to find movies
- **Details**: Click any movie card for full details, cast, and trailer
- **Favorites**: Click the heart icon to save movies

## 🛠️ Tech Stack

- React 19 + Vite 7
- React Router for navigation
- TMDB API for movie data
- CSS3 with custom animations


## 🔑 API Setup

Get your API key from [TMDB](https://www.themoviedb.org/settings/api), create a `.env` file:

```env
VITE_TMDB_API_KEY=your_api_key_here
```

Update `src/services/api.js`:
```javascript
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
```

## 📄 License

MIT

---

Built with ❤️ using React + Vite
