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
  document.querySelectorAll('.portfolio-item, .multimedia-item, .cert-item').forEach(item => {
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

  // Keep the Projects archive visually quiet; its images and type provide the motion.
  if (pageType === 'projects') {
    canvas.remove();
    return;
  }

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
      // Projects is intentionally static so the work remains the visual focus.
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
      // No canvas animation on Projects: imagery and typography carry the page.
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

      // If valid, submit directly to the Web3Forms contact API.
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'TRANSMITTING... <i class="bx bx-loader-alt bx-spin"></i>';
      submitBtn.disabled = true;

      // Extract form data
      const formData = new FormData(contactForm);
      
      const WEB3FORMS_URL = 'https://api.web3forms.com/submit';

      fetch(WEB3FORMS_URL, {
        method: 'POST',
        headers: {
            'Accept': 'application/json'
        },
        body: formData
      })
      .then(async (response) => {
        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.success) {
          throw new Error(result.message || 'The message could not be sent.');
        }

        document.getElementById('success-popup').classList.add('active');
        contactForm.reset();
      })
      .catch(error => {
        console.error('Error:', error);
        alert(error.message || 'Network error. Please check your connection.');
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

// PROJECT COLLECTION SWITCHER
document.addEventListener('DOMContentLoaded', () => {
  const collectionButtons = document.querySelectorAll('.collection-card__action');
  const projectCards = document.querySelectorAll('.reference-project-card[data-project-category]');
  const collectionLanding = document.getElementById('project-collections');
  const collectionDetail = document.getElementById('collection-detail');
  const collectionBack = document.querySelector('.collection-back');
  const projectIntro = document.querySelector('.reference-intro');
  const collectionLabel = document.querySelector('[data-collection-label]');
  const collectionTitle = document.querySelector('[data-collection-title]');
  const collectionDescription = document.querySelector('[data-collection-description]');

  if (!collectionButtons.length || !projectCards.length || !collectionLanding || !collectionDetail || !collectionBack || !projectIntro) return;

  const collections = {
    systems: {
      label: 'Collection 01',
      title: 'Systems',
      description: 'Practical platforms designed around workflows, data, and real-world needs.'
    },
    interactive: {
      label: 'Collection 02',
      title: 'Game Dev & HCI',
      description: 'Interactive work shaped through game development, testing, and interface prototyping.'
    },
    multimedia: {
      label: 'Collection 03',
      title: 'Multimedia',
      description: 'Visual experiments that explore composition, promotion, and creative communication.'
    },
    networking: {
      label: 'Collection 04',
      title: 'Networking',
      description: 'Hands-on simulations that make networking concepts visual and easier to inspect.'
    }
  };

  const showCollection = (category) => {
    const collection = collections[category];
    if (!collection) return;

    projectCards.forEach((card) => {
      card.hidden = card.dataset.projectCategory !== category;
    });

    collectionLabel.textContent = collection.label;
    collectionTitle.textContent = collection.title;
    collectionDescription.textContent = collection.description;
    projectIntro.hidden = true;
    collectionLanding.hidden = true;
    collectionDetail.hidden = false;
    collectionDetail.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const showAllCollections = () => {
    collectionDetail.hidden = true;
    collectionLanding.hidden = false;
    projectIntro.hidden = false;
    collectionLanding.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  collectionButtons.forEach((button) => {
    button.addEventListener('click', () => showCollection(button.dataset.projectCategory));
  });

  collectionBack.addEventListener('click', showAllCollections);
});

// PROJECT DETAIL MODAL
document.addEventListener('DOMContentLoaded', () => {
  const projectDetails = {
    traineetrack: {
      type: 'Capstone · System design · QA',
      title: 'TraineeTrack System',
      summary: 'TraineeTrack brings trainee milestones, performance tracking, tasks, and evaluation records into one organized OJT-management workspace.',
      role: 'Project management & QA',
      focus: 'Trainee records, milestones, and evaluations',
      media: { type: 'image', src: 'images/traineetrack.png', alt: 'TraineeTrack System interface' },
      links: [{ label: 'Open live system', href: 'https://trainee-track-latest.vercel.app/login' }]
    },
    arta: {
      type: 'Project management · Web system',
      title: 'Arta Survey Management System',
      summary: 'A citizen-survey platform designed to collect, manage, and review information that supports better public-service decisions.',
      role: 'Project management',
      focus: 'Survey collection and information review',
      media: { type: 'image', src: 'images/valcitizen.png', alt: 'Arta Survey Management System interface' },
      links: [
        { label: 'Open live site', href: 'http://valcitizen.online/?i=1' },
        { label: 'View repository', href: 'https://github.com/smiley966/Brothers-ARTA.git' }
      ]
    },
    daroobalgie: {
      type: 'Web development · Backend',
      title: 'Daroobalgie Water Refilling Station',
      summary: 'An information and ordering website supported by a functional backend for managing the everyday needs of a water-refilling business.',
      role: 'Web development',
      focus: 'Information, ordering, and business operations',
      media: { type: 'image', src: 'images/daroobalgie.png', alt: 'Daroobalgie Water Refilling Station Website interface' },
      links: [
        { label: 'Open live site', href: 'https://daroobalgie.vercel.app/index.html' },
        { label: 'View repository', href: 'https://github.com/smiley966/daroobalgie.git' }
      ]
    },
    healthylife: {
      type: 'Project management · Health tech',
      title: 'HealthyLife Tracker System',
      summary: 'A daily health tracker made to help users understand their personal metrics and build balanced routines with less friction.',
      role: 'Project management',
      focus: 'Personal metrics and routine-building',
      media: { type: 'image', src: 'images/healthylife.png', alt: 'HealthyLife Tracker System interface' },
      links: [
        { label: 'Open live site', href: 'https://healthylife-tracker-ft9qcvacnrb69uxqpm9ean.streamlit.app/' },
        { label: 'View repository', href: 'https://github.com/smiley966/HealthyLife-Tracker.git' }
      ]
    },
    alhambra: {
      type: 'Java · Game QA',
      title: 'Memories of Alhambra',
      summary: 'A custom-asset 2D top-down action-adventure created in Java, developed with attention to gameplay feel and testing quality.',
      role: 'Game development & testing',
      focus: 'Gameplay flow, custom assets, and quality checks',
      media: { type: 'video', src: 'videos/G1.mp4' },
      links: [{ label: 'Watch preview', href: 'videos/G1.mp4' }]
    },
    taradon: {
      type: 'Game testing · Level balance',
      title: 'Bantay Barangay: TaraDon!',
      summary: 'Testing work centered on a boss-battle experience: reporting issues and helping improve balance so the challenge feels fair for players.',
      role: 'Game tester',
      focus: 'Bug discovery and difficulty balance',
      media: { type: 'video', src: 'videos/taradon_demoreel.mp4' },
      links: [
        { label: 'Open game', href: 'https://elyjuh.itch.io/bantay-barangay-taradon' },
        { label: 'Download project', href: 'https://drive.google.com/drive/folders/1xSDKeqsV2aI9fzDoBvDLiDndPCjoXOFw' }
      ]
    },
    gleeflix: {
      type: 'Figma · Human-computer interaction',
      title: 'Gleeflix',
      summary: 'A streaming-platform prototype that explores clearer content discovery, intuitive navigation, and a focused interface hierarchy.',
      role: 'UX/UI prototyping',
      focus: 'Navigation patterns and interface hierarchy',
      media: { type: 'video', src: 'videos/figmako.mp4' },
      links: [{ label: 'Watch prototype', href: 'videos/figmako.mp4' }]
    },
    'graphic-studies': {
      type: 'Visual design · Creative study',
      title: 'Graphic Studies',
      summary: 'A small collection of visual work that explores conceptual composition, image treatment, and promotional communication.',
      role: 'Visual design',
      focus: 'Conceptual art and advertisement design',
      media: { type: 'image', src: 'images/W2.png', alt: 'Conceptual art project' },
      links: [{ label: 'Open selected work', href: 'images/W2.png' }]
    },
    networking: {
      type: 'Networking · Technical simulations',
      title: 'Networking Exercises',
      summary: 'Six practical simulations that document core networking ideas through clear technical layouts and visual exercises.',
      role: 'Network simulation',
      focus: 'Topology, routing, protocols, and traffic analysis',
      media: { type: 'image', src: 'images/N1.jpg', alt: 'Subnetwork clusters simulation' },
      links: [{ label: 'Open studies', href: 'images/N1.jpg' }]
    }
  };

  const modal = document.getElementById('project-modal');
  const triggers = document.querySelectorAll('.project-details-trigger');
  if (!modal || !triggers.length) return;

  const modalPanel = modal.querySelector('.project-modal__panel');
  const modalType = modal.querySelector('[data-project-modal-type]');
  const modalTitle = modal.querySelector('[data-project-modal-title]');
  const modalSummary = modal.querySelector('[data-project-modal-summary]');
  const modalRole = modal.querySelector('[data-project-modal-role]');
  const modalFocus = modal.querySelector('[data-project-modal-focus]');
  const modalMedia = modal.querySelector('[data-project-modal-media]');
  const modalActions = modal.querySelector('[data-project-modal-actions]');
  const closeButton = modal.querySelector('.project-modal__close');
  let lastTrigger = null;

  const closeModal = () => {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    lastTrigger?.focus();
  };

  const openModal = (key, trigger) => {
    const project = projectDetails[key];
    if (!project) return;

    lastTrigger = trigger;
    modalType.textContent = project.type;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;
    modalRole.textContent = project.role;
    modalFocus.textContent = project.focus;
    modalMedia.replaceChildren();
    modalActions.replaceChildren();

    const mediaElement = document.createElement(project.media.type === 'video' ? 'video' : 'img');
    mediaElement.src = project.media.src;
    if (project.media.type === 'video') {
      mediaElement.controls = true;
      mediaElement.autoplay = true;
      mediaElement.loop = true;
      mediaElement.muted = true;
      mediaElement.playsInline = true;
    } else {
      mediaElement.alt = project.media.alt;
    }
    modalMedia.append(mediaElement);

    project.links.forEach((link) => {
      const action = document.createElement('a');
      action.href = link.href;
      action.target = '_blank';
      action.rel = 'noopener noreferrer';
      action.textContent = link.label;
      const icon = document.createElement('i');
      icon.className = 'bx bx-right-arrow-alt';
      action.append(' ', icon);
      modalActions.append(action);
    });

    modal.hidden = false;
    document.body.classList.add('modal-open');
    closeButton.focus();
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => openModal(trigger.dataset.projectKey, trigger));
  });

  modal.addEventListener('click', (event) => {
    if (event.target.closest('[data-project-modal-close]')) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) closeModal();
  });
});

// OPEN PROJECTS FROM THEIR MEDIA PREVIEW
document.addEventListener('DOMContentLoaded', () => {
  const projectMedia = document.querySelectorAll('.collection-detail .reference-card-media:not(.reference-card-media--network):not(.reference-card-media--split)');

  projectMedia.forEach((media) => {
    const projectCard = media.closest('.reference-project-card');
    const projectLink = projectCard?.querySelector('.reference-project-link, .reference-project-links a');
    if (!projectLink) return;

    const openProject = () => {
      window.open(projectLink.href, '_blank', 'noopener,noreferrer');
    };

    media.classList.add('is-project-link');
    media.setAttribute('tabindex', '0');
    media.setAttribute('role', 'link');
    media.setAttribute('aria-label', `Open ${projectCard.querySelector('h2')?.textContent || 'project'}`);
    media.addEventListener('click', openProject);
    media.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openProject();
      }
    });
  });
});

// NETWORKING IMAGE HOLD PREVIEW
document.addEventListener('DOMContentLoaded', () => {
  const networkPanels = document.querySelectorAll('.collection-detail .reference-card-media--network');

  networkPanels.forEach((panel) => {
    const thumbnails = panel.querySelectorAll(':scope > img');
    if (!thumbnails.length) return;

    const preview = document.createElement('div');
    preview.className = 'network-image-preview';
    preview.hidden = true;

    const previewImage = document.createElement('img');
    preview.append(previewImage);
    panel.append(preview);

    const hidePreview = () => {
      preview.hidden = true;
      previewImage.removeAttribute('src');
    };

    thumbnails.forEach((thumbnail) => {
      thumbnail.setAttribute('tabindex', '0');
      thumbnail.setAttribute('role', 'button');
      thumbnail.setAttribute('aria-label', `Hold to inspect ${thumbnail.alt || 'networking study'}`);

      const showPreview = (event) => {
        if (event.type === 'pointerdown' && event.button !== 0) return;
        event.preventDefault();
        previewImage.src = thumbnail.currentSrc || thumbnail.src;
        previewImage.alt = thumbnail.alt;
        preview.hidden = false;
      };

      thumbnail.addEventListener('pointerdown', showPreview);
      thumbnail.addEventListener('contextmenu', (event) => event.preventDefault());
      thumbnail.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') showPreview(event);
      });
      thumbnail.addEventListener('keyup', (event) => {
        if (event.key === 'Enter' || event.key === ' ') hidePreview();
      });
    });

    window.addEventListener('pointerup', hidePreview);
    window.addEventListener('pointercancel', hidePreview);
    panel.addEventListener('pointerleave', (event) => {
      if (event.buttons) hidePreview();
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const caseFiles = document.querySelector('.ojt-case-files');
  if (!caseFiles) return;

  const tabs = Array.from(caseFiles.querySelectorAll('[data-ojt-case-target]'));
  const panels = Array.from(caseFiles.querySelectorAll('.ojt-case-file'));
  const previous = caseFiles.querySelector('[data-ojt-case-previous]');
  const next = caseFiles.querySelector('[data-ojt-case-next]');
  const current = caseFiles.querySelector('[data-ojt-current-case]');

  if (!tabs.length || !panels.length) return;

  let activeIndex = 0;

  const showCase = (index, focusTab = false) => {
    activeIndex = (index + tabs.length) % tabs.length;
    const activeTab = tabs[activeIndex];
    const activePanelId = activeTab.dataset.ojtCaseTarget;

    tabs.forEach((tab) => {
      const isActive = tab === activeTab;
      tab.classList.toggle('is-active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
      tab.setAttribute('tabindex', isActive ? '0' : '-1');
    });

    panels.forEach((panel) => {
      const isActive = panel.id === activePanelId;
      panel.hidden = !isActive;
      panel.classList.toggle('is-active', isActive);
    });

    if (current) current.textContent = String(activeIndex + 1).padStart(2, '0');
    if (focusTab) activeTab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => showCase(index));
    tab.addEventListener('keydown', (event) => {
      const keys = ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'Home', 'End'];
      if (!keys.includes(event.key)) return;

      event.preventDefault();
      if (event.key === 'Home') showCase(0, true);
      else if (event.key === 'End') showCase(tabs.length - 1, true);
      else if (event.key === 'ArrowRight' || event.key === 'ArrowDown') showCase(activeIndex + 1, true);
      else showCase(activeIndex - 1, true);
    });
  });

  previous?.addEventListener('click', () => showCase(activeIndex - 1));
  next?.addEventListener('click', () => showCase(activeIndex + 1));
  showCase(activeIndex);
});

// GRAPHIC STUDIES IMAGE HOLD PREVIEW
document.addEventListener('DOMContentLoaded', () => {
  const graphicPanels = document.querySelectorAll('.collection-detail .reference-card-media--split');

  graphicPanels.forEach((panel) => {
    const images = panel.querySelectorAll(':scope > img');
    if (!images.length) return;

    const preview = document.createElement('div');
    preview.className = 'graphic-image-preview';
    preview.hidden = true;

    const previewImage = document.createElement('img');
    preview.append(previewImage);
    panel.append(preview);

    const hidePreview = () => {
      preview.hidden = true;
      previewImage.removeAttribute('src');
    };

    images.forEach((image) => {
      image.setAttribute('tabindex', '0');
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', `Hold to inspect ${image.alt || 'graphic study'}`);

      const showPreview = (event) => {
        if (event.type === 'pointerdown' && event.button !== 0) return;
        event.preventDefault();
        previewImage.src = image.currentSrc || image.src;
        previewImage.alt = image.alt;
        preview.hidden = false;
      };

      image.addEventListener('pointerdown', showPreview);
      image.addEventListener('contextmenu', (event) => event.preventDefault());
      image.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') showPreview(event);
      });
      image.addEventListener('keyup', (event) => {
        if (event.key === 'Enter' || event.key === ' ') hidePreview();
      });
    });

    window.addEventListener('pointerup', hidePreview);
    window.addEventListener('pointercancel', hidePreview);
    panel.addEventListener('pointerleave', (event) => {
      if (event.buttons) hidePreview();
    });
  });
});
