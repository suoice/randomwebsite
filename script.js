/* ============ CONFIG — EDIT ME ============ */
const PASSCODE = "0426"; // Set your anniversary date here (MMDD)

// Paste your Spotify track share-links here. 
const TRACKS = [
  { url: "https://open.spotify.com/track/3ZYGUrQ8qZiHv8FAaJ72Uo?si=52f24d38dad3450b" }, 
  { url: "https://open.spotify.com/track/2bhtLYcoRs5Qiid6WouLKe?si=8d01eb8241b848a8" }, 
  { url: "https://open.spotify.com/track/4vhVDkSx9RSb2k6mWFMYNI?si=0af1337a09e042f7" }
];

// The Toys and what they represent about Ela
const TOY_TRAITS = [
  { name: "Bo Peep", icon: "", trait: "Just like how she lights up a room, you make my life significantly brighter and warmer" },
  { name: "Buzz Lightyear", icon: "", trait: "With you by my side. I always feel I can go to infinity and beyond" },
  { name: "Woody", icon: "", trait: "You are the most loyal partner a cowboy could ask for" },
  { name: "Slinky Dog", icon: "", trait: "No matter the situation, you would always go to great lengths and do anything for the people you love" }
];

/* ============ PASSCODE LOGIC ============ */
const digits = Array.from(document.querySelectorAll('.code-digit'));
digits.forEach((input, i) => {
  input.addEventListener('input', () => {
    input.value = input.value.replace(/[^0-9]/g,''); // only numbers
    if (input.value && digits[i+1]) digits[i+1].focus();
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace' && !input.value && digits[i-1]) digits[i-1].focus();
  });
});

document.getElementById('codeForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const entered = digits.map(d => d.value).join('');
  const errorEl = document.getElementById('errorMsg');
  
  if (entered.length < 4) { 
    errorEl.textContent = "Enter all four digits."; 
    return; 
  }
  
if (entered === PASSCODE) {
    errorEl.textContent = "";
    
    // Play the theme song
    const bgMusic = document.getElementById('bgMusic');
    if (bgMusic) {
      bgMusic.volume = 0.5;
      bgMusic.play();
    }

    const lockScreen = document.getElementById('lockScreen');
    const roomScreen = document.getElementById('roomScreen');
    const etchBox = document.querySelector('.etch-a-sketch');
    const comicBurst = document.getElementById('comicBurst');

// 1. Pop the comic burst!
    if (comicBurst) {
      comicBurst.classList.remove('hidden');
      comicBurst.classList.add('burst-animate');
    }

    // 2. Wait 1.8 seconds (1800ms) for the burst to hold and finish, THEN drop the toy
    setTimeout(() => {
      if (etchBox) etchBox.classList.add('andys-coming-drop');

      // 3. Wait another 900ms for toy to fall off screen, then switch to the room
      setTimeout(() => {
        lockScreen.classList.add('hidden');
        roomScreen.classList.remove('hidden');
        
        // Trigger the cinematic room fade-in
        roomScreen.classList.add('room-reveal');
      }, 900);
      
    }, 1800); /* Changed from 800 to 1800 */

  } else {
    errorEl.textContent = "Incorrect passcode, partner. Try again.";
    digits.forEach(d => d.value = '');
    digits[0].focus();
  }
});

/* ============ POPULATE PLAYLIST ============ */
window.onSpotifyIframeApiReady = (IFrameAPI) => {
  const trackList = document.getElementById('trackList');
  const bgMusic = document.getElementById('bgMusic');

  TRACKS.forEach(t => {
    const wrap = document.createElement('div');
    wrap.className = 'track';
    
    if (t.url) {
      const id = (t.url.match(/track\/([a-zA-Z0-9]+)/) || [])[1];
      if (id) {
        // Create an empty container for the API to target
        const embedContainer = document.createElement('div');
        wrap.appendChild(embedContainer);
        trackList.appendChild(wrap);

        const options = {
          width: '100%',
          height: '80',
          uri: `spotify:track:${id}`
        };

        const callback = (EmbedController) => {
          // Listen for playback changes in the Spotify iframe
          EmbedController.addListener('playback_update', e => {
            if (bgMusic) {
              // If Spotify is playing, pause the background music
              if (e.data.isPaused === false) {
                bgMusic.pause();
              } 
              // If Spotify is paused or finished, resume the background music
              else if (e.data.isPaused === true) {
                bgMusic.play();
              }
            }
          });
        };

        IFrameAPI.createController(embedContainer, options, callback);
      }
    } else {
      wrap.innerHTML = `<p style="font-family:'Nunito'; font-size:14px; text-align:center; color:#888; margin:0;">Paste a Spotify link in script.js to show a song here.</p>`;
      trackList.appendChild(wrap);
    }
  });
};

/* ============ POPULATE TOY TRAITS ============ */
const traitsGrid = document.getElementById('traitsGrid');
TOY_TRAITS.forEach(toy => {
  const card = document.createElement('div');
  card.className = 'trait-card';
  card.innerHTML = `
    <div class="trait-pin"></div>
    <div class="trait-icon">${toy.icon}</div>
    <div class="trait-text"><strong>${toy.name}:</strong><br>${toy.trait}</div>
  `;
  traitsGrid.appendChild(card);
});

/* ============ MODAL LOGIC ============ */
document.querySelectorAll('[data-modal]').forEach(btn => {
  btn.addEventListener('click', () => {
    const modalId = btn.getAttribute('data-modal');
    document.getElementById(modalId).classList.add('active');
  });
});

document.querySelectorAll('[data-close]').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.modal-overlay').classList.remove('active');
  });
});

document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
    }
  });
});