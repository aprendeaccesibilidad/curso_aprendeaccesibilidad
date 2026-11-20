document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('img[data-local-fallback]').forEach(img => {
    const fallback = () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = 'true';
      img.src = img.dataset.localFallback;
    };
    img.addEventListener('error', fallback, {once:true});
    if (img.complete && img.naturalWidth === 0) fallback();
  });
});
