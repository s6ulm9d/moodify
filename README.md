```md
# Moodify


AI-powered music recommender that detects user mood using webcam (face-api.js) and plays matching Spotify playlists/tracks. This starter includes a React front-end (Vite) and a lightweight Node.js/Express backend to perform the Authorization Code + PKCE flow with Spotify and act as a small proxy for Spotify Web API calls.


## Features
- Live mood detection (happy, sad, neutral, angry, surprised) using face-api.js
- Spotify authentication (Authorization Code PKCE)
- Fetch playlists for moods and play tracks via Spotify Playback SDK / Web API
- Save favorite mood sessions locally


## Quick start


1. Clone the repo (or copy files from this doc into folders `frontend` and `backend`).


### Backend


2. In `backend` folder:
```bash
npm install
cp .env.example .env
# Fill SPOTIFY_CLIENT_ID and APP_REDIRECT_URI
node server.js
```


### Frontend


3. In `frontend` folder:
```bash
npm install
cp .env.example .env
# Fill REACT_APP_SPOTIFY_REDIRECT_URI and API base
npm run dev
```


## Notes
- You must register a Spotify app at https://developer.spotify.com and set the redirect URI to `http://localhost:5173/callback` (or your chosen URL).
- face-api.js models are loaded from `/models` (you can use public URLs or host locally).


```


---