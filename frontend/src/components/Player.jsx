import React from 'react'

export default function Player({ mood }) {
  const playlists = {
    happy: ["https://open.spotify.com/embed/playlist/37i9dQZF1DXdPec7aLTmlC"],
    sad: ["https://open.spotify.com/embed/playlist/37i9dQZF1DWVrtsSlLKzro"],
    angry: ["https://open.spotify.com/embed/playlist/37i9dQZF1DWXOF1n1VTVUg"],
    surprised: ["https://open.spotify.com/embed/playlist/37i9dQZF1DX0BcQWzuB7ZO"],
    neutral: ["https://open.spotify.com/embed/playlist/37i9dQZF1DX4WYpdgoIcn6"],
    fearful: ["https://open.spotify.com/embed/playlist/37i9dQZF1DX5qgz5HfjtnM"],
    disgusted: ["https://open.spotify.com/embed/playlist/37i9dQZF1DX8FwnYE6PRvL"]
  }

  const playlist = playlists[mood] || playlists.neutral

  return (
    <div className="mt-6 bg-gray-50 p-4 rounded-xl shadow">
      <h3 className="font-semibold text-lg mb-3">
        Mood detected: <span className="text-indigo-600">{mood}</span>
      </h3>
      <iframe
        src={playlist[0]}
        width="100%"
        height="380"
        frameBorder="0"
        allow="encrypted-media"
        title="Spotify Playlist"
        className="rounded-lg"
      />
    </div>
  )
}
