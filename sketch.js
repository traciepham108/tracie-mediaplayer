let song, analyzer, fft;
let frozenSpectrum = [];
let volumeControl;

function preload() {
  song = loadSound('hype-music.mp3');
}

function setup() {
  createCanvas(600, 600);
  angleMode(DEGREES);
  song.loop();

  analyzer = new p5.Amplitude();
  analyzer.setInput(song);

  fft = new p5.FFT();
  fft.setInput(song);

  // Volume slider
  volumeControl = createSlider(0, 1, 0.5, 0.01);
  volumeControl.position(20, 20);
  volumeControl.style('width', '120px');
}

function draw() {
  background(20);
  translate(width / 2, height / 2);

  // Update volume
  song.setVolume(volumeControl.value());

  // Get FFT spectrum
  let spectrum = song.isPlaying() ? fft.analyze() : frozenSpectrum;
  if (song.isPlaying()) frozenSpectrum = spectrum.slice();

  // Frequency groups
  let bass = avg(spectrum.slice(0, 40));
  let mids = avg(spectrum.slice(40, 120));
  let highs = avg(spectrum.slice(120, 200));

  // Draw 3 responsive circles
  drawDotCircle(map(bass, 0, 255, 40, 120), 24, color(255, 120, 150));
  drawDotCircle(map(mids, 0, 255, 80, 180), 32, color(120, 180, 255));
  drawDotCircle(map(highs, 0, 255, 120, 260), 40, color(180, 255, 170));
}

// Draw circles of dots
function drawDotCircle(radius, count, col) {
  fill(col);
  noStroke();
  for (let i = 0; i < count; i++) {
    let angle = map(i, 0, count, 0, 360);
    ellipse(cos(angle) * radius, sin(angle) * radius, 10, 10);
  }
}

// Simple average function
function avg(arr) {
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

// Play / pause by clicking anywhere
function mousePressed() {
  if (song.isPlaying()) {
    song.pause();
  } else {
    userStartAudio();
    song.play();
  }
}
