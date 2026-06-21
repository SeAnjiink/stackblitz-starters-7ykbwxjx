document.addEventListener('DOMContentLoaded', () => {
  console.log("Mining.com.au Design System Loaded (Pixel Perfect)");
  
  // Contoh interaksi hover pada banner (opsional)
  const banner = document.querySelector('.banner-card');
  if(banner) {
      banner.addEventListener('mouseenter', () => {
          banner.style.transform = 'scale(1.01)';
          banner.style.transition = 'transform 0.3s ease';
      });
      banner.addEventListener('mouseleave', () => {
          banner.style.transform = 'scale(1)';
      });
  }
});