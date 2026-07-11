# 🎬 MovieBrowser

A single-page movie browsing application built with **React**, **Vite**, and **Tailwind CSS**, powered by **The Movie Database (TMDB) API**. Search for movies, browse what's popular right now, and view detailed information — cast, rating, genres, and overview — for any title.

> Replace the screenshots in `docs/screenshots/` with your own and update the links below once you've run the app locally.

![Home page](docs/screenshots/home.png)
![Movie details page](docs/screenshots/details.png)

## Features

- 🏠 **Home feed** — browse currently popular movies from TMDB
- 🔎 **Search** — find any movie by title, with live results
- 🎞️ **Movie details page** — dynamic routing (`/movie/:id`) showing poster, backdrop, overview, genres, rating, runtime, director, and top cast
- ⏳ **Loading states** — spinners while data is being fetched
- ⚠️ **Error handling** — friendly error messages with a "Try again" retry action (missing/invalid API key, network errors, no results, etc.)
- 📱 **Responsive design** — works on mobile, tablet, and desktop
- ⚡ Built with Vite for fast dev/build, React Router for client-side routing, and Tailwind CSS for styling

## Tech stack

| Layer      | Technology                     |
|------------|---------------------------------|
| Framework  | React 19 + Vite                 |
| Routing    | React Router 7                  |
| Styling    | Tailwind CSS 4                  |
| Data       | [TMDB API](https://www.themoviedb.org/documentation/api) |
| Linting    | ESLint                          |
| Deployment | Vercel / Netlify                |

## Getting started

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd "Movie Data SPA"
```

### 2. Install dependencies

```bash
npm install
```

### 3. Get a TMDB API key

1. Create a free account at [themoviedb.org](https://www.themoviedb.org/signup).
2. Go to **Settings → API** and request an API key (choose "Developer").
3. Copy the **"API Key (v3 auth)"** value.

### 4. Configure environment variables

Copy the example env file and paste in your key:

```bash
cp .env.example .env
```

Then edit `.env`:

```
VITE_TMDB_API_KEY=your_actual_api_key_here
```

`.env` is already git-ignored, so your key will never be committed.

### 5. Run the dev server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

### 6. Build for production

```bash
npm run build
npm run preview   # optional: preview the production build locally
```

## Project structure

```
src/
├── assets/                  # Static images used in the UI
├── Components/
│   ├── Hero/                # Landing hero banner
│   ├── Navbar/              # Top navigation + search bar
│   └── common/              # Reusable UI: MovieCard, Loader, ErrorMessage, SearchBar
├── pages/
│   ├── Home.jsx             # Popular movies + search results
│   └── MovieDetails.jsx     # Movie details page (dynamic route)
├── services/
│   └── tmdb.js               # TMDB API wrapper (fetch, error handling, image URLs)
├── App.jsx                  # Route definitions
├── main.jsx                 # App entry point (BrowserRouter)
└── index.css                 # Tailwind + global styles
```

## Deployment

### Deploy to Vercel

1. Push this project to GitHub (see below).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel auto-detects the Vite framework preset. Set the **Root Directory** if your repo root isn't the project folder.
4. Add an environment variable: `VITE_TMDB_API_KEY` → your TMDB key.
5. Deploy. A `vercel.json` is already included to handle client-side routing (`/movie/123` refreshes correctly).

### Deploy to Netlify

1. Push this project to GitHub.
2. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project**.
3. Build command: `npm run build` · Publish directory: `dist` (already configured in `netlify.toml`).
4. Add an environment variable: `VITE_TMDB_API_KEY` → your TMDB key.
5. Deploy.

## Pushing to GitHub

If this project isn't already a Git repository:

```bash
git init
git add .
git commit -m "Initial commit: Movie Browser SPA"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## License

This project is for educational/portfolio purposes. Movie data and images are provided by [TMDB](https://www.themoviedb.org/) but this product is not endorsed or certified by TMDB.
