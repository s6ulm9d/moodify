// Simple Express server implementing Spotify Authorization Code + PKCE flow endpoints
const qs = require('query-string')
const axios = require('axios')
const express = require('express')
require('dotenv').config()
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())


const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID || ''
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET || '' // optional if using PKCE
const REDIRECT_URI = process.env.APP_REDIRECT_URI || 'http://localhost:5173/callback'


// In production you must implement PKCE and state validation. This example is intentionally simplified.


app.get('/login', (req, res) => {
const scopes = [
'user-read-private', 'user-read-email', 'user-read-playback-state', 'user-modify-playback-state', 'streaming'
]
const params = qs.stringify({
response_type: 'code',
client_id: CLIENT_ID,
scope: scopes.join(' '),
redirect_uri: REDIRECT_URI
})
res.redirect(`https://accounts.spotify.com/authorize?${params}`)
})


app.get('/callback', async (req, res) => {
const code = req.query.code
if (!code) return res.status(400).send('Missing code')
try {
const body = qs.stringify({
grant_type: 'authorization_code',
code,
redirect_uri: REDIRECT_URI,
client_id: CLIENT_ID,
client_secret: CLIENT_SECRET
})
const tokenRes = await axios.post('https://accounts.spotify.com/api/token', body, {
headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
})
// In a real app set a cookie and redirect to frontend with token stored securely
res.json(tokenRes.data)
} catch (e) {
console.error(e.response && e.response.data)
res.status(500).send('Token exchange failed')
}
})


// Example: return playlists for mood mapping
app.get('/playlists-for-mood', async (req, res) => {
const mood = req.query.mood || 'neutral'
const moodMap = {
happy: ['37i9dQZF1DXdPec7aLTmlC'],
sad: ['37i9dQZF1DWVrtsSlLKzro'],
angry: ['37i9dQZF1DX3YSRoSdA634'],
surprised: ['37i9dQZF1DX4fpCWaHOned'],
neutral: ['37i9dQZF1DXcBWIGoYBM5M']
}
const playlists = (moodMap[mood] || moodMap.neutral).map(id => ({ id, name: 'Playlist', external_urls: { spotify: `https://open.spotify.com/playlist/${id}` } }))
res.json({ playlists })
})


const PORT = process.env.PORT || 8888
app.listen(PORT, () => console.log('Backend running on', PORT))
