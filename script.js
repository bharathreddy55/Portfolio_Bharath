const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const terminal = document.querySelector('.terminal');
const cursor = terminal.querySelector('.cursor');
const lines = [...terminal.querySelectorAll('.line')];
let typingFrame;

// Reserve the final line breaks so typing never moves the résumé button.
function finishTyping() {
  cancelAnimationFrame(typingFrame);
  for (const line of lines) line.style.removeProperty('clip-path');
  cursor.style.visibility = 'visible';
  for (const attr of ['role', 'tabindex', 'aria-label', 'title']) terminal.removeAttribute(attr);
  terminal.removeEventListener('click', finishTyping);
  terminal.removeEventListener('keydown', skipTyping);
}

function skipTyping(event) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    finishTyping();
  }
}

if (motion.matches) {
  finishTyping();
} else {
  cursor.style.visibility = 'hidden';
  lines.forEach(line => line.style.clipPath = 'inset(0 100% 0 0)');
  terminal.addEventListener('click', finishTyping);
  terminal.addEventListener('keydown', skipTyping);
  motion.addEventListener('change', finishTyping, {once:true});
  const start = performance.now();
  function type(now) {
    const elapsed = now - start;
    if (elapsed >= lines.length * 205) return finishTyping();
    lines.forEach((line, index) => {
      const progress = Math.max(0, Math.min(1, (elapsed - index * 205) / 200));
      line.style.clipPath = 'inset(0 ' + (100 - Math.floor(progress * 50) * 2) + '% 0 0)';
    });
    typingFrame = requestAnimationFrame(type);
  }
  typingFrame = requestAnimationFrame(type);
}

const fill = document.getElementById('traceFill');
function updateScroll() {
  const page = document.documentElement;
  const range = page.scrollHeight - page.clientHeight;
  fill.style.transform = 'scaleY(' + (range > 0 ? page.scrollTop / range : 0) + ')';
}
document.addEventListener('scroll', updateScroll, {passive:true});
window.addEventListener('resize', updateScroll);
updateScroll();

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('nav');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', String(menu.getAttribute('aria-expanded') !== 'true'));
});
document.addEventListener('click', event => {
  if (!navigation.contains(event.target) || event.target.closest('nav a')) closeMenu();
});
navigation.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});
navigation.addEventListener('focusout', event => {
  if (!navigation.contains(event.relatedTarget)) closeMenu();
});

if ('IntersectionObserver' in window && !motion.matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      element.classList.add('in');
      observer.unobserve(element);
    }
  }, {rootMargin:'0px 0px 45px'});
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

}

// ---------- INTERACTIVE PAPER AIRPLANE POINTER TRAIL ----------
(function() {
  const canvas = document.getElementById('pointer-trail-canvas');
  if (!canvas || !window.matchMedia('(pointer: fine)').matches) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let frame = 0;
  function schedule() {
    if (!frame && !motion.matches) frame = requestAnimationFrame(loop);
  }
  motion.addEventListener('change', () => {
    document.documentElement.classList.remove('has-custom-cursor');
    cancelAnimationFrame(frame);
    frame = 0;
    particles.length = 0;
    hasMoved = false;
    plane.opacity = plane.targetOpacity = 0;
    ctx.clearRect(0, 0, width, height);
  });
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    schedule();
  });

  const plane = {
    x: width / 2,     // Nose coordinates
    y: height / 2,
    tailX: width / 2, // Tail coordinates for rotation and trailing calculations
    tailY: height / 2,
    angle: 0,
    targetX: width / 2,
    targetY: height / 2,
    opacity: 0,
    targetOpacity: 0,
    scale: 1,
    targetScale: 1,
    morph: 0,
    targetMorph: 0
  };

  const particles = [];
  let hasMoved = false;
  let isHoveringClickable = false;
  let reticleAngle = 0;

  // Listen globally to mouse movements
  window.addEventListener('mousemove', (e) => {
    if (motion.matches) return;
    document.documentElement.classList.add('has-custom-cursor');
    schedule();
    plane.targetX = e.clientX;
    plane.targetY = e.clientY;
    
    if (!hasMoved) {
      plane.x = e.clientX;
      plane.y = e.clientY;
      plane.tailX = e.clientX;
      plane.tailY = e.clientY;
      hasMoved = true;
    }
    
    plane.targetOpacity = 1;
  });

  document.addEventListener('mouseleave', () => {
    schedule();
    plane.targetOpacity = 0;
  });

  // Track hover states for interactive elements to scale the plane cursor
  document.addEventListener('mouseover', (e) => {
    isHoveringClickable = Boolean(e.target.closest('a, button, .arch-node, [role="button"]'));
    if (hasMoved) schedule();
  });

  function spawnParticle(x, y, angle) {
    // Spawn at the back center of the plane (which corresponds to x, y tail position)
    const force = 0.6 + Math.random() * 1.4;
    const pVx = -Math.cos(angle) * force + (Math.random() - 0.5) * 0.5;
    const pVy = -Math.sin(angle) * force + (Math.random() - 0.5) * 0.5;

    particles.push({
      x: x,
      y: y,
      vx: pVx,
      vy: pVy,
      size: 2.0 + Math.random() * 2.0,
      // Sparks change to pure cool teal when hovering / scanning
      colorType: isHoveringClickable ? 'teal' : (Math.random() > 0.45 ? 'copper' : 'teal'),
      life: 1.0,
      decay: 0.01 + Math.random() * 0.012
    });
  }

  function update() {
    // Fade opacity, scaling, and morph transitions
    plane.opacity += (plane.targetOpacity - plane.opacity) * 0.08;
    plane.targetScale = isHoveringClickable ? 1.85 : 1.4;
    plane.scale += (plane.targetScale - plane.scale) * 0.15;
    
    plane.targetMorph = isHoveringClickable ? 1.0 : 0.0;
    plane.morph += (plane.targetMorph - plane.morph) * 0.15;

    // Nose locks to target coordinates instantly
    plane.x = plane.targetX;
    plane.y = plane.targetY;

    // Tail lags behind nose
    const dx = plane.x - plane.tailX;
    const dy = plane.y - plane.tailY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist > 0.5) {
      // Easing factor controls tail lag sensitivity
      const ease = 0.22;
      plane.tailX += dx * ease;
      plane.tailY += dy * ease;

      // Update angle pointing from tail to nose
      plane.angle = Math.atan2(dy, dx);

      // Spawn trail particles based on movement (generates a thicker, longer trail)
      if (dist > 2) {
        if (Math.random() < 0.75) spawnParticle(plane.tailX, plane.tailY, plane.angle);
        if (dist > 8 && Math.random() < 0.45) spawnParticle(plane.tailX, plane.tailY, plane.angle);
      }
    }

    // Particle updates
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.972; // friction reduced so they drift further
      p.vy *= 0.972;
      p.life -= p.decay;

      if (p.life <= 0) {
        particles.splice(i, 1);
      }
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Draw active particles
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      
      // Secondary soft glow circle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life * 3, 0, Math.PI * 2);
      if (p.colorType === 'copper') {
        ctx.fillStyle = `rgba(200, 129, 79, ${p.life * 0.12})`;
      } else {
        ctx.fillStyle = `rgba(95, 168, 160, ${p.life * 0.12})`;
      }
      ctx.fill();

      // Main core particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
      if (p.colorType === 'copper') {
        ctx.fillStyle = `rgba(230, 180, 140, ${p.life * 0.9})`;
      } else {
        ctx.fillStyle = `rgba(180, 230, 225, ${p.life * 0.9})`;
      }
      ctx.fill();
    }

    // Draw paper airplane if visible (fades out as morph approaches 1.0)
    if (plane.opacity > 0.01 && plane.morph < 0.99) {
      ctx.save();
      // Translate to nose position
      ctx.translate(plane.x, plane.y);
      ctx.rotate(plane.angle);
      ctx.scale(plane.scale, plane.scale);
      ctx.globalAlpha = plane.opacity * (1 - plane.morph);

      // 1. Draw Offset Shadow (aligned to shifted coordinates)
      ctx.save();
      ctx.translate(2, 3);
      ctx.fillStyle = 'rgba(11, 14, 17, 0.35)';
      ctx.beginPath();
      ctx.moveTo(0, 0);          // Nose at (0,0)
      ctx.lineTo(-27, -8);       // Top Wing Tip
      ctx.lineTo(-21, -2);       // Left Inner Fold
      ctx.lineTo(-19, 0);        // Center Back Fold
      ctx.lineTo(-21, 2);        // Right Inner Fold
      ctx.lineTo(-27, 8);        // Bottom Wing Tip
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 2. Draw Folded Paper Airplane Faces
      // Top wing face (bright copper)
      ctx.fillStyle = 'rgba(200, 129, 79, 0.95)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-27, -8);
      ctx.lineTo(-21, -2);
      ctx.closePath();
      ctx.fill();

      // Bottom wing face (darker copper)
      ctx.fillStyle = 'rgba(138, 90, 55, 0.95)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-27, 8);
      ctx.lineTo(-21, 2);
      ctx.closePath();
      ctx.fill();

      // Center valley/keel (teal accent)
      ctx.fillStyle = 'rgba(95, 168, 160, 0.95)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-21, -2);
      ctx.lineTo(-19, 0);
      ctx.lineTo(-21, 2);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }

    // Draw high-tech target reticle scanner if hovering clickable elements (fades in as morph approaches 1.0)
    if (plane.opacity > 0.01 && plane.morph > 0.01) {
      ctx.save();
      ctx.translate(plane.x, plane.y);
      
      // Update rotation angle for spinning effect
      reticleAngle += 0.04;
      ctx.rotate(reticleAngle);
      ctx.globalAlpha = plane.opacity * plane.morph;

      // Breathing pulse animation for the reticle radius
      const pulse = Math.sin(Date.now() * 0.008) * 1.2;
      const r = 12 + pulse; 

      // 1. Draw Reticle Shadow
      ctx.save();
      ctx.translate(1.5, 2);
      ctx.strokeStyle = 'rgba(11, 14, 17, 0.35)';
      ctx.lineWidth = 1.5;
      
      // Circle shadow
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
      
      // Ticks shadow
      ctx.beginPath();
      for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 2) {
        ctx.moveTo(Math.cos(angle) * (r - 3), Math.sin(angle) * (r - 3));
        ctx.lineTo(Math.cos(angle) * (r + 4), Math.sin(angle) * (r + 4));
      }
      ctx.stroke();
      ctx.restore();

      // 2. Draw Scanner Ring & Ticks (Teal)
      ctx.strokeStyle = 'rgba(95, 168, 160, 0.95)'; // --teal
      ctx.lineWidth = 1.5;

      // Outer dashed/segmented ring
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.setLineDash([3, 3]);
      ctx.stroke();
      ctx.setLineDash([]); // Reset dash

      // Crosshair ticks
      ctx.beginPath();
      for (let angle = 0; angle < Math.PI * 2; angle += Math.PI / 2) {
        ctx.moveTo(Math.cos(angle) * (r - 3), Math.sin(angle) * (r - 3));
        ctx.lineTo(Math.cos(angle) * (r + 4), Math.sin(angle) * (r + 4));
      }
      ctx.stroke();

      // Center laser dot (Copper)
      ctx.fillStyle = 'rgba(200, 129, 79, 0.95)'; // --copper
      ctx.beginPath();
      ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  function loop() {
    update();
    draw();
    frame = 0;
    const settling = Math.abs(plane.opacity - plane.targetOpacity) > .001 ||
      Math.abs(plane.morph - plane.targetMorph) > .001 ||
      Math.hypot(plane.x - plane.tailX, plane.y - plane.tailY) > .5;
    if (particles.length || settling || (isHoveringClickable && plane.targetOpacity)) schedule();
  }
})();

// ---------- SeatSync Interactive Visualizer Logic ----------
function toggleSeatSyncArch() {
  const arch = document.getElementById('seatsync-arch');
  const btn = document.getElementById('seatsync-toggle-btn');
  btn.setAttribute('aria-expanded', String(arch.style.display !== 'flex'));
  if (arch.style.display === 'none' || arch.style.display === '') {
    arch.style.display = 'flex';
    btn.textContent = '📊 Hide System Design';
  } else {
    arch.style.display = 'none';
    btn.textContent = '📊 System Design';
  }
}

const nodeInfo = {
  client: {
    title: "// Frontend: React (Vite, TypeScript, Tailwind)",
    text: "Provides a responsive grid showing real-time seat states (Available, Held, Booked). Initiates double-click simulated race conditions to stress-test backend idempotency."
  },
  gateway: {
    title: "// Entrypoint: Spring Cloud Gateway",
    text: "Operates as a stateless reverse proxy on port 8080, handling JWT parsing and CORS validation before routing requests to Eureka-discovered microservices."
  },
  eureka: {
    title: "// Service Discovery: Netflix Eureka Registry",
    text: "Dynamic microservice register allowing load-balanced service-to-service communication. Decouples service hostnames from port routing paths."
  },
  services: {
    title: "// Core Engines: Booking & Event Microservices",
    text: "The event service manages seat maps and event metadata. The booking service orchestrates distributed transactions, locks, and payments."
  },
  redis: {
    title: "// Redis session checks",
    text: "The user, booking, and event services check Redis to see whether the session behind an access token is still active."
  },
  db: {
    title: "// PostgreSQL row locks",
    text: "The event service locks the selected seat rows and reserves them in one transaction. All seats share one hold ID and a five-minute deadline."
  },
  kafka: {
    title: "// Event Bus: Apache Kafka Broker",
    text: "Dispatches events asynchronously when booking transactions succeed. Allows Event and Booking services to trigger user notifications without blocking."
  },
  notification: {
    title: "// Booking notifications",
    text: "A worker consumes Kafka events and sends confirmations separately from checkout."
  },
  idempotency: {
    title: "// Checkout retries",
    text: "The demo payment endpoint reuses a saved attempt when the booking and idempotency key match. No real card is charged."
  }
};

function showArchInfo(nodeKey, element) {
  // Remove active class from all nodes
  const nodes = document.querySelectorAll('.arch-node');
  nodes.forEach(n => n.classList.remove('active'));
  
  // Add active class to clicked node
  element.classList.add('active');
  
  // Update explanations text
  const info = nodeInfo[nodeKey];
  if (info) {
    document.getElementById('arch-explain-title').textContent = info.title;
    document.getElementById('arch-explain-text').textContent = info.text;
  }
}
