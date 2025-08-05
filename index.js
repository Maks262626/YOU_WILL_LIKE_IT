const video = document.getElementById('video');
const meme = document.querySelector('.meme');
video.style.display = 'none';

document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    video.style.display = 'block';
    meme.style.display = 'none';
    video.play();
  }, 3000)
});
