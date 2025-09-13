import React, { useEffect, useRef, useState } from 'react'
import * as faceapi from 'face-api.js'

export default function CameraMood({ onMood }) {
  const videoRef = useRef()
  const [loading, setLoading] = useState(true)
  const [cameraOn, setCameraOn] = useState(false)
  const [cameraError, setCameraError] = useState(false)

  const [modelsLoaded, setModelsLoaded] = useState(false)

  useEffect(() => {
    let mounted = true

    async function loadModels() {
      try {
        const MODEL_URL = '/models'
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
        ])
        if (!mounted) return
        setModelsLoaded(true)
        setLoading(false)
      } catch (err) {
        console.error('Error loading face-api models:', err)
        setLoading(false)
      }
    }

    loadModels()
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    let stream
    let mounted = true
    let detectInterval

    async function startVideo() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: true })
        if (!mounted || !videoRef.current) return
        videoRef.current.srcObject = stream
        videoRef.current.play()

        detectInterval = setInterval(async () => {
          if (!videoRef.current) return
          const options = new faceapi.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.5 })
          const res = await faceapi.detectSingleFace(videoRef.current, options).withFaceExpressions()
          if (res && res.expressions) {
            const expr = res.expressions
            const mood = Object.keys(expr).reduce((a, b) => (expr[a] > expr[b] ? a : b))
            onMood && onMood(mood)
          }
        }, 800)
      } catch (err) {
        console.error('Camera error:', err)
        setCameraError(true)
      }
    }

    if (cameraOn && modelsLoaded) startVideo()
    else {
      // stop camera
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(track => track.stop())
        videoRef.current.srcObject = null
      }
      if (detectInterval) clearInterval(detectInterval)
    }

    return () => {
      mounted = false
      if (stream) stream.getTracks().forEach(track => track.stop())
      if (detectInterval) clearInterval(detectInterval)
    }
  }, [cameraOn, modelsLoaded, onMood])

  return (
    <div className="card">
      <h3>🎥 Live Mood Detector</h3>
      {loading && <p>⏳ Loading face-api models...</p>}
      {cameraError && <p style={{ color: 'red' }}>Camera access blocked! Please allow it in browser settings.</p>}
      <video
        ref={videoRef}
        width={360}
        height={260}
        autoPlay
        muted
        playsInline
        style={{ borderRadius: 12 }}
      />
      <button
        onClick={() => setCameraOn(prev => !prev)}
        className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
      >
        {cameraOn ? 'Stop Camera' : 'Start Camera'}
      </button>
    </div>
  )
}
