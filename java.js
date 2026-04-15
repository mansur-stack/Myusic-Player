/* ========================
   Sonic Music Player
   Works directly in VS Code - no server needed!
   Place audio files in the same folder as index.html
   ======================== */

// ==================
// Configuration
// ==================

const playlist = [
  {
    title: "Aurora",
    artist: "Digital Dreams",
    src: "./myusic/A_amirz_MegaBeatsZ_-_Siqnal_talianski_Remix-[medxkwYolwk].m4a",
    genre: "Electronic",
  },
  {
    title: "Midnight City",
    artist: "Neon Lights",
    src: "./myusic/AUTOMOTIVO NATALINO BR MC GW MAGOTH TTK.mp3",
    genre: "Synthwave",
  },
  {
    title: "Cosmic Journey",
    artist: "Space Wave",
    src: "./myusic/Crystal МОЁТ X ТЛЕЕТ _TikTok_ _Clean Audio_.mp3",
    genre: "Ambient",
  },
  {
    title: "Cosmic Journey",
    artist: "Space Wave",
    src: "./myusic/Cuando se moja la tarea _Slowed_ Japanese Remix_ - 1 HOUR.mp3",
    genre: "Ambient",
  },
  {
    title: "Cosmic Journey",
    artist: "Space Wave",
    src: "./myusic/Arabic bass.m4a",
    genre: "Ambient",
  },
  {
    title: "Cosmic Journey",
    artist: "Space Wave",
    src: "./myusic/DAGESTANI - Буйно голова.mp3",
    genre: "Ambient",
  },
  {
    title: "Cosmic Journey",
    artist: "Space Wave",
    src: "./myusic/Kimga yoz kimga kuz video _kayzo _ronaldo.mp3",
    genre: "Ambient",
  },
  {
    title: "Cosmic Journey",
    artist: "Space Wave",
    src: "./myusic/Måneskin - Beggin_ _Lyrics_.mp3",
    genre: "Ambient",
  },
  {
    title: "Cosmic Journey",
    artist: "Space Wave",
    src: "./myusic/Ай_Ай_Девушки_Кайфовать_хочу_Кайфовать.m4a",
    genre: "Ambient",
  },
  {
    title: "Cosmic Journey",
    artist: "Space Wave",
    src: "./myusic/Phonk_songs_for_workout_viral_phonk_songs_phonk_viralphonk_.m4a",
    genre: "Ambient",
  },
  {
    title: "Cosmic Journey",
    artist: "Space Wave",
    src: "./myusic/WSPQuH4bkkjUTw.mp3",
    genre: "Ambient",
  },
  {
    title: "Bolalik Mood",
    artist: "Space Wave",
    src: "./myusic/AbroBey_Bolalik_Mood_video-[0jPjArBeJOk].m4a",
    genre: "Ambient",
  },
  {
    title: "Bolalik Mood",
    artist: "Space Wave",
    src: "./myusic/Crystal МОЁТ X ТЛЕЕТ _TikTok_ _Clean Audio_.mp3",
    genre: "Ambient",
  },
];

// ==================
// DOM Elements
// ==================

// Audio
const audioPlayer = document.getElementById("audioPlayer");

// Buttons
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const repeatBtn = document.getElementById("repeatBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const clearQueueBtn = document.getElementById("clearQueueBtn");

// Display Elements
const songTitle = document.getElementById("songTitle");
const artistName = document.getElementById("artistName");
const songGenre = document.getElementById("songGenre");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const volumeValue = document.getElementById("volumeValue");
const albumArt = document.getElementById("albumArt");

// Sliders
const progressBar = document.getElementById("progressBar");
const progressFill = document.getElementById("progressFill");
const progressHandle = document.getElementById("progressHandle");
const volumeSlider = document.getElementById("volumeSlider");

// Playlist & Navigation
const playlistEl = document.getElementById("playlist");
const navItems = document.querySelectorAll(".nav-item");

// Settings
const autoPlayNext = document.getElementById("autoPlayNext");
const loopSingle = document.getElementById("loopSingle");
const showVisualizer = document.getElementById("showVisualizer");
const themeSelect = document.getElementById("themeSelect");

// Icons
const playIcon = playBtn.querySelector(".play-icon");
const pauseIcon = playBtn.querySelector(".pause-icon");

// ==================
// State Variables
// ==================

let currentSongIndex = 0;
let isPlaying = false;
let isDraggingProgress = false;
let repeatMode = 0; // 0: no repeat, 1: repeat all, 2: repeat one
let isShuffle = false;
let queue = [...playlist];

// ==================
// Initialize App
// ==================

function init() {
  loadTheme();
  renderPlaylist();
  loadSong(currentSongIndex);
  setupEventListeners();
  updateVolume();
  console.log("🎵 Sonic Music Player Ready!");
}

// ==================
// Theme Management
// ==================

function loadTheme() {
  const savedTheme = localStorage.getItem("theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  themeSelect.value = savedTheme;
}

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}

// ==================
// Tab Navigation
// ==================

function switchTab(tabName) {
  // Hide all tabs
  document.querySelectorAll(".tab-content").forEach((tab) => {
    tab.classList.remove("active");
  });

  // Show selected tab
  document.getElementById(tabName).classList.add("active");

  // Update nav active state
  navItems.forEach((item) => {
    item.classList.remove("active");
    if (item.dataset.tab === tabName) {
      item.classList.add("active");
    }
  });
}

// ==================
// Render Playlist
// ==================

function renderPlaylist() {
  playlistEl.innerHTML = "";

  queue.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = `${song.title} - ${song.artist}`;
    li.dataset.index = index;

    if (index === currentSongIndex) {
      li.classList.add("active");
    }

    li.addEventListener("click", () => {
      currentSongIndex = index;
      loadSong(currentSongIndex);
      loadAudio(currentSongIndex);
      play();
      updatePlaylist();
    });

    playlistEl.appendChild(li);
  });
}

// ==================
// Update Playlist UI
// ==================

function updatePlaylist() {
  document.querySelectorAll(".playlist li").forEach((li, index) => {
    if (index === currentSongIndex) {
      li.classList.add("active");
    } else {
      li.classList.remove("active");
    }
  });
}

// ==================
// Load Song Metadata
// ==================

function loadSong(index) {
  const song = queue[index];
  songTitle.textContent = song.title;
  artistName.textContent = song.artist;
  songGenre.textContent = song.genre || "Music";

  if (isPlaying) {
    albumArt.style.animation = "float 6s ease-in-out infinite";
  } else {
    albumArt.style.animation = "none";
  }
}

// ==================
// Load Audio File
// ==================

function loadAudio(index) {
  const song = queue[index];
  audioPlayer.src = song.src;
  audioPlayer.load();
}

// ==================
// Play Music
// ==================

function play() {
  if (!audioPlayer.src) {
    alert(
      "⚠️ Audio file not found. Make sure you have placed audio files in the same folder.",
    );
    return;
  }

  audioPlayer.play().catch((error) => {
    console.error("❌ Error playing audio:", error);
    alert("⚠️ Could not play audio: " + queue[currentSongIndex].src);
  });

  isPlaying = true;
  updatePlayBtnUI();
  albumArt.style.animation = "float 6s ease-in-out infinite";
}

// ==================
// Pause Music
// ==================

function pause() {
  audioPlayer.pause();
  isPlaying = false;
  updatePlayBtnUI();
  albumArt.style.animation = "none";
}

// ==================
// Update Play Button UI
// ==================

function updatePlayBtnUI() {
  if (isPlaying) {
    playIcon.classList.add("hidden");
    pauseIcon.classList.remove("hidden");
  } else {
    playIcon.classList.remove("hidden");
    pauseIcon.classList.add("hidden");
  }
}

// ==================
// Toggle Play/Pause
// ==================

function togglePlayPause() {
  if (isPlaying) {
    pause();
  } else {
    play();
  }
}

// ==================
// Next Song
// ==================

function nextSong() {
  if (isShuffle) {
    currentSongIndex = Math.floor(Math.random() * queue.length);
  } else {
    currentSongIndex = (currentSongIndex + 1) % queue.length;
  }

  loadSong(currentSongIndex);
  loadAudio(currentSongIndex);
  updatePlaylist();

  if (isPlaying) {
    play();
  }
}

// ==================
// Previous Song
// ==================

function prevSong() {
  if (audioPlayer.currentTime > 3) {
    audioPlayer.currentTime = 0;
  } else {
    currentSongIndex = (currentSongIndex - 1 + queue.length) % queue.length;
    loadSong(currentSongIndex);
    loadAudio(currentSongIndex);
    updatePlaylist();

    if (isPlaying) {
      play();
    }
  }
}

// ==================
// Toggle Repeat
// ==================

function toggleRepeat() {
  repeatMode = (repeatMode + 1) % 3;

  if (repeatMode === 0) {
    repeatBtn.style.opacity = "0.5";
    repeatBtn.style.color = "";
  } else if (repeatMode === 1) {
    repeatBtn.style.opacity = "1";
    repeatBtn.style.color = "var(--primary-light)";
  } else {
    repeatBtn.style.opacity = "1";
    repeatBtn.style.color = "var(--accent-light)";
  }
}

// ==================
// Toggle Shuffle
// ==================

function toggleShuffle() {
  isShuffle = !isShuffle;

  if (isShuffle) {
    shuffleBtn.style.opacity = "1";
    shuffleBtn.style.color = "var(--primary-light)";
  } else {
    shuffleBtn.style.opacity = "0.5";
    shuffleBtn.style.color = "";
  }
}

// ==================
// Format Time
// ==================

function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";

  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);

  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

// ==================
// Update Progress Bar
// ==================

function updateProgress() {
  if (!isDraggingProgress && audioPlayer.duration) {
    const percent = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    progressFill.style.width = percent + "%";
    progressHandle.style.left = percent + "%";

    currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
  }
}

// ==================
// Update Duration
// ==================

function updateDuration() {
  if (audioPlayer.duration) {
    durationEl.textContent = formatTime(audioPlayer.duration);
  }
}

// ==================
// Seek Progress
// ==================

function seekProgress(e) {
  const rect = progressBar.getBoundingClientRect();
  const x = e.clientX || (e.touches && e.touches[0].clientX);
  const percent = (x - rect.left) / rect.width;
  const time = percent * audioPlayer.duration;

  audioPlayer.currentTime = Math.max(0, Math.min(time, audioPlayer.duration));
}

// ==================
// Update Volume
// ==================

function updateVolume() {
  const volume = volumeSlider.value / 100;
  audioPlayer.volume = volume;
  volumeValue.textContent = volumeSlider.value + "%";
}

// ==================
// On Song End
// ==================

function onSongEnd() {
  if (repeatMode === 2) {
    // Repeat single song
    audioPlayer.currentTime = 0;
    play();
  } else if (loopSingle.checked) {
    audioPlayer.currentTime = 0;
    play();
  } else {
    nextSong();
  }
}

// ==================
// Clear Queue
// ==================

function clearQueue() {
  if (confirm("Clear all songs from queue?")) {
    queue = [];
    currentSongIndex = 0;
    pause();
    renderPlaylist();
  }
}

// ==================
// Setup Event Listeners
// ==================

function setupEventListeners() {
  // Navigation
  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      switchTab(item.dataset.tab);
    });
  });

  // Play/Pause button
  playBtn.addEventListener("click", togglePlayPause);

  // Next/Previous buttons
  nextBtn.addEventListener("click", nextSong);
  prevBtn.addEventListener("click", prevSong);

  // Repeat and Shuffle
  repeatBtn.addEventListener("click", toggleRepeat);
  shuffleBtn.addEventListener("click", toggleShuffle);

  // Progress bar
  progressBar.addEventListener("mousedown", () => {
    isDraggingProgress = true;
  });

  progressBar.addEventListener("mousemove", (e) => {
    if (isDraggingProgress) {
      seekProgress(e);
    }
  });

  document.addEventListener("mouseup", () => {
    isDraggingProgress = false;
  });

  progressBar.addEventListener("click", seekProgress);

  // Touch support
  progressBar.addEventListener("touchstart", () => {
    isDraggingProgress = true;
  });

  progressBar.addEventListener("touchmove", (e) => {
    if (isDraggingProgress && e.touches.length > 0) {
      seekProgress(e.touches[0]);
    }
  });

  document.addEventListener("touchend", () => {
    isDraggingProgress = false;
  });

  // Volume control
  volumeSlider.addEventListener("input", () => {
    updateVolume();
    // Update slider background
    const percent = (volumeSlider.value / 100) * 100;
    volumeSlider.style.setProperty("--slider-percent", percent + "%");
  });

  // Audio events
  audioPlayer.addEventListener("timeupdate", updateProgress);
  audioPlayer.addEventListener("loadedmetadata", updateDuration);
  audioPlayer.addEventListener("ended", onSongEnd);
  audioPlayer.addEventListener("play", () => {
    isPlaying = true;
    updatePlayBtnUI();
  });
  audioPlayer.addEventListener("pause", () => {
    isPlaying = false;
    updatePlayBtnUI();
  });

  // Clear queue button
  if (clearQueueBtn) {
    clearQueueBtn.addEventListener("click", clearQueue);
  }

  // Theme selector
  themeSelect.addEventListener("change", (e) => {
    setTheme(e.target.value);
  });

  // Settings
  if (autoPlayNext) {
    autoPlayNext.addEventListener("change", () => {
      localStorage.setItem("autoPlayNext", autoPlayNext.checked);
    });
  }

  // Keyboard shortcuts
  document.addEventListener("keydown", handleKeyboard);
}

// ==================
// Keyboard Shortcuts
// ==================

function handleKeyboard(e) {
  // Avoid shortcuts when typing in inputs
  if (e.target.tagName === "INPUT" && e.target.type !== "range") return;

  switch (e.code) {
    case "Space":
      e.preventDefault();
      togglePlayPause();
      break;
    case "KeyN":
      nextSong();
      break;
    case "KeyP":
      prevSong();
      break;
    case "KeyR":
      toggleRepeat();
      break;
    case "KeyS":
      toggleShuffle();
      break;
    case "ArrowRight":
      e.preventDefault();
      audioPlayer.currentTime = Math.min(
        audioPlayer.currentTime + 5,
        audioPlayer.duration,
      );
      break;
    case "ArrowLeft":
      e.preventDefault();
      audioPlayer.currentTime = Math.max(audioPlayer.currentTime - 5, 0);
      break;
  }
}

// ==================
// Start Application
// ==================

document.addEventListener("DOMContentLoaded", init);
