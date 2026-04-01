// ===== ELEMENTS =====
const audio = document.getElementById("audio");
const playlistElement = document.getElementById("playlist");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const nowPlayingEl = document.getElementById("nowPlaying");

// ✅ ADD THESE 2 LINES ONLY
const searchInput = document.getElementById("search");
const toggleBtn = document.getElementById("toggleMode");


// ===== PLAYLIST DATA =====
const playlists = {
  "PLAYLIST 1": [
    { title: "Pagal Iravai", src: "music/pagal-iravai.mp3" },
    { title: "Pogiren", src: "music/pogiren.mp3" }
  ],
  "PLAYLIST 2": [
    { title: "Nee Paartha Vizhigal", src: "music/nee-paartha-vizhigal.mp3" },
    { title: "Kannae Kanmaniye", src: "music/kannae-kanmaniye.mp3" }
  ]
};

let currentPlaylist = null;
let currentSongIndex = 0;

// ===== SHOW PLAYLISTS =====
function showPlaylists() {
  playlistElement.innerHTML = "";

  Object.keys(playlists).forEach((name) => {
    let li = document.createElement("li");
    li.textContent = "🎶 " + name;

    li.onclick = () => {
      currentPlaylist = name;
      showSongs(name);
    };

    playlistElement.appendChild(li);
  });
}

// ===== SHOW SONGS =====
function showSongs(playlistName) {
  playlistElement.innerHTML = "";

  let songs = playlists[playlistName];

  songs.forEach((song, index) => {
    let li = document.createElement("li");

    // ⭐ ADD THIS (highlight current song)
    if (index === currentSongIndex && !audio.paused) {
      li.innerHTML = "▶ 🎵 " + song.title;  // play icon
      li.classList.add("active-song");
    } else {
      li.innerHTML = "🎵 " + song.title;
    }

    li.onclick = () => {
      currentSongIndex = index;
      playSong();
      showSongs(currentPlaylist); // refresh UI
    };

    playlistElement.appendChild(li);
  });

  let back = document.createElement("li");
  back.textContent = "⬅ Back";
  back.style.color = "yellow";
  back.onclick = showPlaylists;

  playlistElement.appendChild(back);
}

// ===== PLAY =====
function playSong() {
  let songs = playlists[currentPlaylist];
  let song = songs[currentSongIndex];

  if (audio.src !== window.location.href + song.src) {
    audio.src = song.src;
    audio.load();
  }

  audio.play();
  document.body.classList.remove("paused");

  // ⭐ ADD THIS (SHOW SONG NAME)
  nowPlayingEl.textContent = "Now Playing: " + song.title;
}
// ===== PAUSE =====
function pauseSong() {
  audio.pause();
  document.body.classList.add("paused");
}

// ===== NEXT =====
function nextSong() {
  let songs = playlists[currentPlaylist];
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  playSong();
}

// ===== PREVIOUS =====
function prevSong() {
  let songs = playlists[currentPlaylist];
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  playSong();
}

// ===== AUTO NEXT =====
audio.addEventListener("ended", () => {
  nextSong();
});

// ===== PROGRESS BAR =====
audio.addEventListener("timeupdate", () => {
  let percent = (audio.currentTime / audio.duration) * 100;
  progress.value = percent || 0;

  currentTimeEl.textContent = formatTime(audio.currentTime);
  durationEl.textContent = formatTime(audio.duration);
});

// ===== SEEK =====
progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

// ===== TIME FORMAT =====
function formatTime(time) {
  if (isNaN(time)) return "0:00";
  let min = Math.floor(time / 60);
  let sec = Math.floor(time % 60);
  return `${min}:${sec < 10 ? "0" + sec : sec}`;
}

// ===== INIT =====
showPlaylists();


// =====================================================
// ✅ ONLY NEW PART ADDED (SEARCH + TOGGLE)
// =====================================================

// ===== SEARCH =====
searchInput.addEventListener("keyup", function () {
  const value = this.value.toLowerCase();
  const items = playlistElement.querySelectorAll("li");

  items.forEach(item => {
    const text = item.textContent.toLowerCase();

    if (text.includes(value)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
});

// ===== TOGGLE MODE =====
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    toggleBtn.textContent = "☀️";
  } else {
    toggleBtn.textContent = "🌙";
  }
});