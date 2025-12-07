// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  // Close menu when a link is clicked
  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('active');
    });
  });
}

// Room detail gallery
const thumbnails = document.querySelectorAll('.thumbnail');
const mainImage = document.getElementById('mainImage');

if (thumbnails.length > 0 && mainImage) {
  thumbnails.forEach(thumb => {
    thumb.addEventListener('click', (e) => {
      const fullImageUrl = e.target.dataset.full;
      mainImage.style.opacity = '0';
      
      setTimeout(() => {
        mainImage.src = fullImageUrl;
        mainImage.style.opacity = '1';
      }, 150);

      // Update active thumbnail
      thumbnails.forEach(t => t.style.opacity = '0.7');
      e.target.style.opacity = '1';
    });

    // Initialize first thumbnail as active
    if (thumb === thumbnails[0]) {
      thumb.style.opacity = '1';
    }
  });
}

// Enquiry modal functions
function openEnquiry(roomType = '') {
  const modal = document.getElementById('enquiryModal');
  const roomTypeInput = document.getElementById('roomType');
  
  if (modal) {
    modal.classList.add('active');
    if (roomType && roomTypeInput) {
      roomTypeInput.value = roomType;
    }
  }
}

function closeEnquiry() {
  const modal = document.getElementById('enquiryModal');
  if (modal) {
    modal.classList.remove('active');
  }
}

// Close modal when clicking outside
const modal = document.getElementById('enquiryModal');
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeEnquiry();
    }
  });
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeEnquiry();
  }
});

// Lazy load images
if ('IntersectionObserver' in window) {
  const images = document.querySelectorAll('img[data-src]');
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
        observer.unobserve(img);
      }
    });
  });

  images.forEach(img => imageObserver.observe(img));
}
