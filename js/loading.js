(() => {
  const TIPS = [
    "Tekan Spasi saat menikung untuk drift dan isi turbo boost lebih cepat!",
    "Kumpulkan koin di lintasan untuk membeli dan upgrade motor di Garasi!",
    "Aktifkan Skill (Q) di saat genting untuk menyalip lawan di tikungan terakhir!",
    "Ambil kotak item di jalan lalu tekan E untuk memakai sandal, roket, atau perisai!",
    "Ganti sudut kamera dengan tombol C atau gunakan gamepad untuk kontrol lebih mantap!",
    "Tuntaskan lintasan dengan bintang penuh untuk membuka sirkuit baru yang lebih menantang!"
  ];

  const slides = Array.from(document.querySelectorAll(".load-bg img"));
  const tipEl = document.getElementById("ldTip");
  let slideIdx = 0;
  let tipIdx = 0;
  let timer = null;

  function showSlide(idx) {
    if (!slides.length) return;
    slideIdx = ((idx % slides.length) + slides.length) % slides.length;
    slides.forEach((img, i) => img.classList.toggle("active", i === slideIdx));
  }

  function showTip(idx) {
    if (!tipEl) return;
    tipIdx = ((idx % TIPS.length) + TIPS.length) % TIPS.length;
    tipEl.style.opacity = "0";
    setTimeout(() => {
      tipEl.innerHTML = `<strong>TIPS:</strong> ${TIPS[tipIdx]}`;
      tipEl.style.opacity = "1";
    }, 180);
  }

  function startRotation() {
    if (timer) return;
    timer = setInterval(() => {
      if (document.body.dataset.s !== "load") {
        clearInterval(timer);
        timer = null;
        return;
      }
      showSlide(slideIdx + 1);
      showTip(tipIdx + 1);
    }, 4200);
  }

  window.onLoadScreen = (track, progress) => {
    if (progress === 0) {
      if (track?.id === "bali") showSlide(1);
      else if (track?.id === "sawah") showSlide(2);
      else showSlide(0);
      showTip(Math.floor(Math.random() * TIPS.length));
      startRotation();
    }
  };

  // Initial state immediately on page load
  showSlide(0);
  if (tipEl) tipEl.innerHTML = `<strong>TIPS:</strong> ${TIPS[0]}`;
  startRotation();

  // Register Service Worker for instant repeat loads (offline cache)
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
})();
