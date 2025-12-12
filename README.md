# 🎵 p5.js Audio Visualizer

This project is a simple and beginner-friendly audio visualizer built using p5.js and p5.sound. It plays music, analyzes its frequency levels using FFT, and displays them as animated circles that react to bass, mids, and highs.

---

## 🚀 Features
Click anywhere to **Play / Pause** the music  
**Volume slider** for real-time control  
**FFT-based visualizer** (bass, mids, highs)  
Smooth animations using circles made of dots  
Clean and minimal user interface  

---

## 📁 Project Structure

---

## 🧠 How It Works

### 1. Loading the Audio
The music file is loaded in `preload()`:
```js
song = loadSound('hype-music.mp3');


volumeControl = createSlider(0, 1, 0.5, 0.01);
