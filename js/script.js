// ============================================
// Mobile Menu Toggle
// ============================================

const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuToggle) {
  mobileMenuToggle.addEventListener('click', () => {
    mobileMenuToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
  });

  // Close menu when link is clicked
  const mobileLinks = mobileMenu.querySelectorAll('.nav-link-mobile');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenuToggle.classList.remove('active');
      mobileMenu.classList.remove('active');
    });
  });
}

// ============================================
// Contact Form Handling
// ============================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form data
    const formData = new FormData(contactForm);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      service: formData.get('service'),
      message: formData.get('message')
    };

    // Log the data (in production, this would be sent to a server)
    console.log('Form submitted:', data);

    // Show success message
    showSuccessMessage(contactForm);

    // Reset form
    contactForm.reset();
  });
}

function showSuccessMessage(form) {
  // Create success message
  const successMsg = document.createElement('div');
  successMsg.className = 'success-message';
  successMsg.textContent = '✓ Thank you! We\'ll be in touch shortly.';
  successMsg.style.cssText = `
    background-color: #27ae60;
    color: white;
    padding: 1rem;
    border-radius: 6px;
    margin-bottom: 1rem;
    animation: slideDown 0.3s ease-out;
  `;

  form.parentNode.insertBefore(successMsg, form);

  // Remove message after 5 seconds
  setTimeout(() => {
    successMsg.style.animation = 'slideUp 0.3s ease-out';
    setTimeout(() => successMsg.remove(), 300);
  }, 5000);
}

// ============================================
// Smooth Scroll for Anchor Links
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    
    // Skip empty anchors and toggle buttons
    if (href === '#' || this.classList.contains('mobile-menu-toggle')) {
      return;
    }

    e.preventDefault();

    const target = document.querySelector(href);
    if (target) {
      const navHeight = document.querySelector('.navbar').offsetHeight;
      const targetPosition = target.offsetTop - navHeight - 20;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ============================================
// Navbar Scroll Effect
// ============================================

const navbar = document.querySelector('.navbar');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;

  if (currentScrollY > 100) {
    navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
  } else {
    navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
  }

  lastScrollY = currentScrollY;
}, { passive: true });

// ============================================
// Scroll Animation for Elements
// ============================================

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe cards
document.querySelectorAll('.service-card, .practice-item, .why-card, .team-member, .testimonial-card').forEach(el => {
  el.style.opacity = '0';
  observer.observe(el);
});

// ============================================
// Active Navigation Link
// ============================================

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  let currentSection = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    const navHeight = document.querySelector('.navbar').offsetHeight;

    if (window.scrollY >= sectionTop - navHeight - 50) {
      currentSection = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    link.style.borderBottomColor = '';

    if (link.getAttribute('href').slice(1) === currentSection) {
      link.style.color = '#2c5aa0';
      link.style.borderBottomColor = '#2c5aa0';
    }
  });
}

window.addEventListener('scroll', updateActiveNavLink, { passive: true });

// ============================================
// CSS Animations
// ============================================

const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes slideUp {
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-20px);
    }
  }
`;
document.head.appendChild(style);

// ============================================
// Initialize on Load
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  // Set initial active link
  updateActiveNavLink();

  // Add loading animation
  document.body.style.opacity = '1';
});

// ============================================
// Utility: Form Validation
// ============================================

function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validatePhone(phone) {
  const re = /^[\d\s\-\+\(\)]+$/;
  return re.test(phone) || phone === '';
}

// Add validation on form input
if (contactForm) {
  const emailInput = contactForm.querySelector('input[name="email"]');
  const phoneInput = contactForm.querySelector('input[name="phone"]');

  if (emailInput) {
    emailInput.addEventListener('blur', () => {
      if (emailInput.value && !validateEmail(emailInput.value)) {
        emailInput.style.borderColor = '#e74c3c';
      } else {
        emailInput.style.borderColor = '';
      }
    });
  }

  if (phoneInput) {
    phoneInput.addEventListener('blur', () => {
      if (phoneInput.value && !validatePhone(phoneInput.value)) {
        phoneInput.style.borderColor = '#e74c3c';
      } else {
        phoneInput.style.borderColor = '';
      }
    });
  }
}

// ============================================
// Keyboard Navigation
// ============================================

document.addEventListener('keydown', (e) => {
  // Close mobile menu with Escape
  if (e.key === 'Escape' && mobileMenu.classList.contains('active')) {
    mobileMenuToggle.classList.remove('active');
    mobileMenu.classList.remove('active');
  }
});

// ============================================
// Console Message (Optional)
// ============================================

console.log('%cSmith & Partners Law Firm', 'font-size: 20px; font-weight: bold; color: #2c5aa0;');
console.log('%cTrusted Legal Counsel', 'color: #c9a961; font-size: 14px;');
