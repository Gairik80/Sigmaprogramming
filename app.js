console.log('app.js loaded');

// ---- Elements ----
const video = document.getElementById('bgVideo');
const hero = document.querySelector('.Hero_MovieReviews');
// const music = document.getElementById('bgMusic'); // optional, remove if unused
// const soundBtn = document.getElementById('soundToggle'); // optional, remove if unused

if (!video) console.error('Video element not found — check id="bgVideo" on your <video> tag');
if (!hero) console.error('Hero element not found — check .Hero_MovieReviews class on your section');

// ---- Reusable fade function ----
function fadeAudio(mediaEl, targetVolume, duration) {
  if (!mediaEl) return;

  const startVolume = mediaEl.volume;
  const startTime = performance.now();

  if (targetVolume > 0 && mediaEl.paused) {
    mediaEl.play().catch(err => console.log('Play failed:', err));
  }

  function step(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    mediaEl.volume = startVolume + (targetVolume - startVolume) * progress;

    if (progress < 1) {
      requestAnimationFrame(step);
    } else if (targetVolume === 0) {
      mediaEl.pause(); // fully faded out, stop playback
    }
  }

  requestAnimationFrame(step);
}

// ---- Intersection Observer: play/pause + fade video audio based on hero visibility ----
if (video && hero) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      console.log('Hero isIntersecting:', entry.isIntersecting, '| ratio:', entry.intersectionRatio.toFixed(2));

      if (entry.isIntersecting) {
        video.muted = false;
        fadeAudio(video, 1, 500); // fade in to full volume

        // If you're also using a separate music track, fade it out when video is visible:
        // fadeAudio(music, 0, 1500);
      } else {
        fadeAudio(video, 0, 750); // fade out to silence

        // Fade music back in once video is off-screen:
        // fadeAudio(music, 0.6, 1500);
      }
    });
  }, {
    threshold: 0
  });

  observer.observe(hero);
}



const box = document.querySelector('.Title');
const bgVideo = document.getElementById('bgVideo');

if (box && bgVideo) {
  box.addEventListener('mouseenter', () => {
    bgVideo.style.filter = 'blur(15px)';
    background.color = rgba( 0, 0, 0, 0.5);
  });

  box.addEventListener('mouseleave', () => {
    bgVideo.style.filter = 'blur(0px)';
    background.color = rgba( 0, 0, 0, 0);
  });
}


const music = document.getElementById('bg-music');
music.volume = 0.25;