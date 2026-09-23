//SCROLL ANIMATION
document.addEventListener('DOMContentLoaded', function () {
  // Select all elements with the 'animate' class (for text and other elements)
  const animatedElements = document.querySelectorAll('.animate');

  // Function to handle the animation when the element is in view
  const handleAnimation = (entries, observer) => {
    entries.forEach(entry => {
      const element = entry.target;
      
      if (entry.isIntersecting) {
        // Add animation class when element comes into view
        
        if (element.classList.contains('in-view') || element.dataset.animating === 'true') return;
        element.dataset.animating = 'true';

        // Set animation delay (optional based on custom data attribute)
        const delay = element.getAttribute('data-animate-delay') || '0s';
        const delayMs = parseFloat(delay) * 1000;
        
        element.animationTimeout = setTimeout(() => {
          element.classList.add('in-view');
        }, delayMs);
      }
    });
  };

  // Create an intersection observer for animated elements
  const observer = new IntersectionObserver(handleAnimation, {
    threshold: 0.1, // Trigger when 10% of the element is in view
  });

  // Observe each element for text and other animations
  animatedElements.forEach(element => {
    observer.observe(element);
  });
});

//CLICK IMAGE
// Get elements
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close-btn');

if (lightbox && lightboxImg && closeBtn) {
  // Open image in lightbox when clicked
  document.querySelectorAll('.portfolio-item, .multimedia-item, .cert-item, .ojt-item').forEach(item => {
    item.addEventListener('click', function(e) {
      e.preventDefault();
      const img = this.querySelector('img');
      if (img) {
        lightbox.style.display = 'flex';
        lightbox.style.justifyContent = 'center';
        lightbox.style.alignItems = 'center';
        lightboxImg.src = img.src;
      }
    });
  });

  // Close lightbox when X is clicked
  closeBtn.onclick = function() {
    lightbox.style.display = 'none';
  }

  // Close lightbox when clicking outside the image
  lightbox.onclick = function(e) {
    if (e.target === lightbox) {
      lightbox.style.display = 'none';
    }
  }
}

//DESCRIPTIONS
function toggleDesc(img) {
  const item = img.parentElement;
  item.classList.toggle("active");
}

// MOVING BACKGROUND EFFECT
document.addEventListener("DOMContentLoaded", function() {
  // Dynamically inject the canvas so you don't need to edit index.html
  const canvas = document.createElement('canvas');
  canvas.id = 'moving-bg';
  document.body.prepend(canvas);
  const ctx = canvas.getContext('2d');

  let width, height;
  let particles = [];
  let mouse = { x: -1000, y: -1000 };
  let time = 0;

  // Determine which page we are currently on
  let pageType = 'home';
  if (document.getElementById('about')) pageType = 'about';
  else if (document.getElementById('projects')) pageType = 'projects';
  else if (document.getElementById('contact')) pageType = 'contact';
  else if (document.getElementById('ojt')) pageType = 'ojt';

  // Track mouse for interactive effects
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  function init() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    particles = [];
    
    if (pageType === 'home') {
      // Minimalist Floating Geometric Shapes
      const numShapes = 30;
      const shapes = ['circle', 'square', 'triangle'];
      for (let i = 0; i < numShapes; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 20 + 10,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 1) * 0.5 - 0.2, // Drift upwards slowly
          rot: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.02,
          shape: shapes[Math.floor(Math.random() * shapes.length)],
          color: Math.random() > 0.85 ? '142, 13, 60' : '20, 23, 31', // Occasional red accent
          alpha: Math.random() * 0.08 + 0.03
        });
      }
    } else if (pageType === 'about') {
      const numParticles = Math.floor((width * height) / 9000);
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * width, y: Math.random() * height,
          radius: Math.random() * 1.5 + 0.5,
          vx: (Math.random() - 0.5) * 0.6, vy: (Math.random() - 0.5) * 0.6
        });
      }
    } else if (pageType === 'projects') {
      // Projects: Minimal Cyber Data (Squares & Crosses instead of bubbles)
      for (let i = 0; i < 60; i++) {
        particles.push({
          x: Math.random() * width, y: Math.random() * height,
          radius: Math.random() * 2 + 1.5,
          vx: (Math.random() - 0.5) * 0.2, 
          vy: (Math.random() - 0.5) * 0.2,
          baseAlpha: Math.random() * 0.4 + 0.1,
          angle: Math.random() * Math.PI * 2,
          pulseSpeed: Math.random() * 0.02 + 0.01,
          type: Math.random() > 0.5 ? 'square' : 'cross'
        });
      }
    } else if (pageType === 'contact') {
      for (let i = 0; i < 20; i++) {
        particles.push({
          x: Math.random() * width, y: Math.random() * height,
          r: Math.random() * 150 + 50,
          vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
          color: Math.random() > 0.5 ? '20, 23, 31' : '74, 78, 92' 
        });
      }
    } else if (pageType === 'ojt') {
      // OJT: Tech Radar & Hexagonal Telemetry Nodes
      for (let i = 0; i < 45; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 2 + 1.5,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          pulse: Math.random() * Math.PI * 2,
          pulseSpeed: Math.random() * 0.02 + 0.015,
          size: Math.random() * 14 + 6,
          ringRadius: Math.random() * 25 + 15,
          color: Math.random() > 0.4 ? '97, 218, 251' : '244, 241, 235'
        });
      }
    }
  }

  function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, width, height);
    time += 0.02;

    if (pageType === 'home') {
      // Home: Minimalist Floating Geometric Shapes
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.rotSpeed;
        
        // Smooth wrapping around the screen edges
        if (p.x < -50) p.x = width + 50;
        if (p.x > width + 50) p.x = -50;
        if (p.y < -50) p.y = height + 50;
        if (p.y > height + 50) p.y = -50;
        
        // Subtle parallax from mouse position
        let offsetX = 0;
        let offsetY = 0;
        if (mouse.x !== -1000) {
            offsetX = (mouse.x - width / 2) * 0.02 * (p.size / 20);
            offsetY = (mouse.y - height / 2) * 0.02 * (p.size / 20);
        }
        
        ctx.save();
        ctx.translate(p.x + offsetX, p.y + offsetY);
        ctx.rotate(p.rot);
        ctx.strokeStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        
        if (p.shape === 'circle') {
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        } else if (p.shape === 'square') {
          ctx.rect(-p.size, -p.size, p.size * 2, p.size * 2);
        } else if (p.shape === 'triangle') {
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.866, p.size * 0.5);
          ctx.lineTo(-p.size * 0.866, p.size * 0.5);
          ctx.closePath();
        }
        
        ctx.stroke();
        ctx.restore();
      });
    } 
    else if (pageType === 'about') {
      // About: Futuristic Cyber Node Network (No Triangles)
      for (let i = 0; i < particles.length; i++) {
        let p1 = particles[i];
        
        // Mouse Repulsion Physics
        let dx = mouse.x - p1.x;
        let dy = mouse.y - p1.y;
        let mouseDist = Math.hypot(dx, dy);
        if (mouseDist < 200) {
          let force = (200 - mouseDist) / 200;
          p1.x -= dx * force * 0.03;
          p1.y -= dy * force * 0.03;
        }

        for (let j = i + 1; j < particles.length; j++) {
          let p2 = particles[j];
          let dist1 = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          
          if (dist1 < 130) {
            // Draw connecting glowing cyber line
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(97, 218, 251, ${(1 - dist1 / 130) * 0.6})`;
            ctx.lineWidth = 1;
            ctx.stroke();

            // Random flowing data packets along lines
            if (Math.random() > 0.99) {
               ctx.beginPath();
               let midX = (p1.x + p2.x) / 2 + (Math.random() * 10 - 5);
               let midY = (p1.y + p2.y) / 2 + (Math.random() * 10 - 5);
               ctx.arc(midX, midY, 1.5, 0, Math.PI * 2);
               ctx.fillStyle = '#61DAFB';
               ctx.fill();
            }
          }
        }
      }
      
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        
        // Fluid boundary wrapping
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
        
        // Draw cyber node with glow
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 241, 235, 0.9)`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#61DAFB';
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    } else if (pageType === 'projects') {
      // Projects: Minimal Floating Cyber Data
      particles.forEach(p => {
        p.x += p.vx; 
        p.y += p.vy; 
        p.angle += p.pulseSpeed;
        
        // Fluid boundary wrapping
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;
        
        let alpha = p.baseAlpha + Math.sin(p.angle) * 0.2;
        
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.shadowBlur = p.radius * 3;
        ctx.shadowColor = 'rgba(97, 218, 251, 0.6)';
        
        if (p.type === 'square') {
          ctx.rotate(p.angle * 2); // Slow rotation for squares
          ctx.fillStyle = `rgba(97, 218, 251, ${Math.max(0.05, alpha)})`;
          ctx.fillRect(-p.radius, -p.radius, p.radius * 2, p.radius * 2);
        } else {
          // Draw sci-fi HUD crosshairs (+)
          ctx.strokeStyle = `rgba(97, 218, 251, ${Math.max(0.05, alpha)})`;
          ctx.lineWidth = 1;
          let size = p.radius * 1.5;
          ctx.beginPath();
          ctx.moveTo(-size, 0); ctx.lineTo(size, 0);
          ctx.moveTo(0, -size); ctx.lineTo(0, size);
          ctx.stroke();
        }
        
        ctx.restore();
      });
      ctx.shadowBlur = 0;
    } 
    else if (pageType === 'contact') {
      // Contact: Floating Ambient Orbs
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -p.r) p.x = width + p.r;
        if (p.x > width + p.r) p.x = -p.r;
        if (p.y < -p.r) p.y = height + p.r;
        if (p.y > height + p.r) p.y = -p.r;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, 0.03)`;
        ctx.fill();
        ctx.strokeStyle = `rgba(${p.color}, 0.1)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    } else if (pageType === 'ojt') {
      // OJT: Connected telemetry grid and pulse rings
      for (let i = 0; i < particles.length; i++) {
        let p1 = particles[i];

        // Subtle mouse interaction
        let dx = mouse.x - p1.x;
        let dy = mouse.y - p1.y;
        let mouseDist = Math.hypot(dx, dy);
        if (mouseDist < 180) {
          let force = (180 - mouseDist) / 180;
          p1.x -= dx * force * 0.02;
          p1.y -= dy * force * 0.02;
        }

        for (let j = i + 1; j < particles.length; j++) {
          let p2 = particles[j];
          let dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(97, 218, 251, ${(1 - dist / 140) * 0.35})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += p.pulseSpeed;

        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;

        let alpha = 0.3 + Math.sin(p.pulse) * 0.25;

        // Draw core node
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${Math.max(0.1, alpha)})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(97, 218, 251, 0.5)';
        ctx.fill();
        ctx.shadowBlur = 0;

        // Occasional concentric radar pulse ring
        if (p.size > 14) {
          let ringScale = (Math.sin(p.pulse) + 1) * 0.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.ringRadius * ringScale, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(97, 218, 251, ${(1 - ringScale) * 0.2})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();
        }
      });
    }
  }

  init();
  animate();

  // Resize canvas when window resizes
  window.addEventListener('resize', init);
});

// IMAGE AUTO CYCLER
document.addEventListener('DOMContentLoaded', () => {
  const profileImg = document.querySelector('.profile-container img');
  
  if (profileImg) {
    // Auto-cycle through the specified sequence
    const images = ['images/PIC1.jpg', 'images/PIC4.jpg', 'images/PIC3.jpg', 'images/PIC6.jpg'];
    let currentIndex = 0;

    // Preload images to prevent flickering the first time it loads
    images.forEach(src => {
      const img = new Image();
      img.src = src;
    });
    
    // Automatically change the image every 2 seconds (2000 milliseconds)
    setInterval(() => {
      currentIndex = (currentIndex + 1) % images.length;
      profileImg.src = images[currentIndex];
    }, 2000);
  }
});

// FRONTEND EMAIL VALIDATION
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contact-form');
  const emailInput = document.getElementById('email-input');
  const emailError = document.getElementById('email-error');

  if (contactForm && emailInput && emailError) {
    // List of common typos to catch before submission
    const commonTypos = ['gamil.com', 'yaho.com', 'outlok.com', 'gmial.com', 'yahooo.com', 'ymail.com', 'hotmial.com', 'gmail.co', 'gmal.com'];
    
    // Strict Regex for standard email formatting
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    contactForm.addEventListener('submit', function(e) {
      e.preventDefault(); // Stop default form submission
      
      const emailValue = emailInput.value.trim();
      let isValid = true;
      let errorMessage = "";

      if (!emailRegex.test(emailValue)) {
        isValid = false;
        errorMessage = "Please enter a valid email format.";
      } else {
        const domain = emailValue.split('@')[1].toLowerCase();
        if (commonTypos.includes(domain)) {
          isValid = false;
          errorMessage = `Did you mean to type a different domain? "${domain}" looks like a typo.`;
        }
      }

      if (!isValid) {
        emailError.textContent = errorMessage;
        emailError.classList.add('visible');
        emailInput.style.borderBottomColor = '#E83E8C'; // Highlight input with error color
        return; // Stop execution here
      }

      // If valid, submit via AJAX (fetch) to Supabase
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'TRANSMITTING... <i class="bx bx-loader-alt bx-spin"></i>';
      submitBtn.disabled = true;

      // Extract form data
      const formData = new FormData(contactForm);
      
      // === FORMSUBMIT.CO CONFIGURATION ===
      const FORMSUBMIT_URL = 'https://formsubmit.co/ajax/sanozarafael966@gmail.com'; 

      fetch(FORMSUBMIT_URL, {
        method: 'POST',
        headers: {
            'Accept': 'application/json'
        },
        body: formData
      })
      .then(response => {
        if (response.ok) {
            document.getElementById('success-popup').classList.add('active');
            contactForm.reset();
        } else {
            alert('Something went wrong with the server. Please try again.');
        }
      })
      .catch(error => {
        console.error('Error:', error);
        alert('Network error. Please check your connection.');
      })
      .finally(() => {
        submitBtn.innerHTML = originalBtnText;
        submitBtn.disabled = false;
      });
    });

    // Clear the error message automatically when the user starts typing again
    emailInput.addEventListener('input', () => {
      if (emailError.classList.contains('visible')) {
        emailError.textContent = "";
        emailError.classList.remove('visible');
        emailInput.style.borderBottomColor = ''; // Reset border
      }
    });

    // Close Popup Logic
    const closePopupBtn = document.getElementById('close-popup');
    if (closePopupBtn) {
        closePopupBtn.addEventListener('click', () => {
            document.getElementById('success-popup').classList.remove('active');
        });
    }
  }
});