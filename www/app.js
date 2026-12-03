let count = 0;
const btn = document.getElementById('actionBtn');
const text = document.getElementById('counterText');

if (btn && text) {
  btn.addEventListener('click', () => {
    count += 1;
    text.textContent = 'Klik: ' + count;
    if (typeof window.showInterstitialAd === 'function' && count % 5 === 0) {
      window.showInterstitialAd();
    }
  });
}