// Simple scroll animation effect
window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  const scrollY = window.scrollY + window.innerHeight / 1.3;

  sections.forEach(sec => {
    if (scrollY > sec.offsetTop) {
      sec.classList.add('visible');
    }
  });
});

let image = document.getElementById('image');

image.addEventListener('mouseover', function() {
  image.style.transform = 'scale(1.2)';
  image.style.transition = 'transform 0.3s ease';
});

image.addEventListener('mouseout', function() {
  image.style.transform = 'scale(1)';
  image.style.transition = 'transform 0.3s ease';
});

