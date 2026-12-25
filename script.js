'use strict';

// Each featured project adds a short data flow and engineering notes to the common card.
const projects = [
  {
    id: 'seatsync', name: 'SeatSync', repo: 'SeatSync', demo: 'seat-sync-ecru', status: 'Demo',
    icon: 'M2 5h20v5a2 2 0 0 0 0 4v5H2v-5a2 2 0 0 0 0-4zM15 5v3m0 3v2m0 3v3',
    title: 'Distributed Ticket Reservation & Transaction Management System',
    problem: 'Two buyers select the same seat. Only one should get the hold, and a checkout retry should never create a second payment.',
    stack: ['Java','Spring Boot','PostgreSQL','Redis','Kafka'],
    flow: ['React client','REST gateway','Inventory hold','Checkout','Kafka'],
    decisions: 'I gave the inventory service ownership of seat availability. A PostgreSQL row lock serializes competing requests, and a version field adds an optimistic check against stale writes. Redis checks active sessions. After confirmation, an outbox keeps the notification event until Kafka acknowledges it.',
    edge: 'The first buyer gets a five-minute hold. A competing request sees the held seat and the entire group request fails. Confirmation requires the matching hold ID before expiry. If the client retries the same simulated payment with its original idempotency key, the service returns the stored attempt.',
    validation: 'PostgreSQL integration tests cover overlapping seat groups and check that rejecting one seat leaves no partial hold. The repository includes the Docker-based test commands.',
    limits: 'Checkout simulates a payment. Before connecting a provider, I would test reconciliation after timeouts and duplicate callbacks.',
    details: [
      ['Inventory and booking','The event service checks each seat in a transaction. The booking service stores the quoted price in cents and locks the booking during payment or cancellation.'],
      ['Delivery and recovery','A worker resumes pending confirmations. A Kafka consumer retries temporary email failures. At-least-once delivery can still produce a duplicate email.']
    ]
  },
  {
    id:'researchagent', name:'ResearchAgent', repo:'Research-Agent', status:'Ongoing',
    icon:'M10 3h4v4h-4zM3 17h4v4H3zM17 17h4v4h-4zM12 7v5m-7 5v-5h14v5M9 12l3-3 3 3-3 3z',
    title:'Asynchronous Agentic Research & Evidence Evaluation Platform',
    problem:'Readers need to trace a generated brief back to its sources. Each run records progress, saves evidence and checks citations before export.',
    stack:['Java','LangChain4j','PostgreSQL','RabbitMQ','Redis','SSE'],
    flow:['Plan','Search','Read','Compare claims','Select evidence','Review','Cite & export'],
    decisions:'I store the run and its pending job together in PostgreSQL. A dispatcher sends the job to RabbitMQ. The worker saves numbered events, and Redis signals the API to stream updates to the browser through server-sent events.',
    edge:'If the queue is unavailable, the dispatcher retries. After a disconnect, the browser resumes from the last event it received. Users can see a failed run in the progress stream, while operators can investigate logged failures and overdue jobs.',
    validation:'Seven synthetic cases check quotation provenance, evidence selection, citation structure and uncertainty wording. A quotation can match its source even when the interpretation is wrong. These tests do not measure factual accuracy.',
    limits:'The next step is to review live reports against saved sources and human evidence labels, then test recovery with real broker interruptions.',
    evidence:'evaluation/v1'
  },
  {
    id:'gatelabs', name:'GateLabs', repo:'GateLabs', demo:'gatelabs-taupe', status:'Web app',
    icon:'M3 3v18h18M8 16v-4m5 4V5m5 11V9',
    title:'Intelligent Examination & Performance Analytics Platform',
    problem:'A total score hides where a student lost marks. GateLabs separates penalties, missed questions and topic performance to guide revision.',
    stack:['JavaScript','Firebase','Chart.js','Playwright'],
    flow:['Answers','Exam rules','Attempt history','Topic analysis','Review'],
    decisions:'I apply each exam’s marking rules before saving the attempt. Students can compare their history, review wrong or skipped answers and revisit bookmarks. Device and cloud save indicators show where results are available.',
    edge:'I separate skipped questions from incorrect ones so that accuracy reflects attempted questions. The publishing tool checks answer formats and sets incomplete records aside. Optional AI explanations require a configured provider.',
    validation:'In the browser test below, one correct response earns a mark, one wrong answer costs a third and 148 skips add no penalty. The score rounds to 0.67. The test also checks the review filter and topic breakdown with Firebase simulated.',
    limits:'Structural checks cannot certify an answer key. Subject review and production Firebase access checks are separate release steps.',
    image:'Photos/gatelabs-results.png', evidence:'tests'
  },
  {
    id:'queue', name:'Smart Queue Alert', repo:'Smart-Queue-Alert-System', status:'Prototype',
    icon:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M5 12h14M9 8h6M9 16h6',
    title:'Cloud-Based Computer Vision Queue Monitoring System',
    problem:'A canteen operator can estimate crowd levels from a single photo and check the count against the people marked in the image.',
    stack:['Python','AWS S3','Rekognition','Google Colab'],
    flow:['Upload photo','S3','Rekognition','Count people','Crowd level'],
    decisions:'I built a Colab workflow that sends an uploaded image to S3, requests person detections from Rekognition and draws a box around each detection. The count maps to Low, Moderate or Crowded.',
    edge:'Someone standing near the queue can be counted, while an obscured person may be missed. Keeping the annotated image beside the alert lets a reviewer spot both problems.',
    validation:'The notebook supports a visual check against the original photo. The repository also describes an optional evaluation on recent uploads. I have no verified accuracy figure to report.',
    limits:'This prototype processes individual images. I would next label a set of images across camera angles and lighting conditions, then compare counts against manual reviews.'
  },
  {
    id:'aethercast',name:'AetherCast',repo:'AetherCast-MERN',demo:'aether-cast-mern',demoLabel:'Music app',status:'Earlier version',
    title:'AI-Enhanced Podcast Publishing & Content Management Platform',
    problem:'Creators could record audio in the browser and draft episode summaries and tags with Gemini. The current app focuses on music.',
    stack:['React','MongoDB','Gemini API']
  },
  {
    id:'watermark',name:'Digital Watermarking',repo:'Digital-Watermarking-Images',status:'Prototype',
    title:'Spatial and Frequency Domain Image Watermarking System',
    problem:'Embed and extract a hidden mark to compare how pixel values and frequency coefficients store ownership information.',
    stack:['Python','OpenCV','NumPy']
  },
  {
    id:'limitless',name:'Limitless',repo:'Limitless',demo:'limitless-tan',status:'Web app',
    title:'Cross-Platform Cloud File Management System',
    problem:'Find and organize files across Telegram Saved Messages and linked groups from a shared web and mobile interface.',
    stack:['React','TypeScript','Capacitor','Telegram API']
  },
  {
    id:'aurahabit',name:'AuraHabit',demo:'aura-habit-roan',status:'Web app',
    title:'Gamified Habit Management & Behavioral Analytics Platform',
    problem:'Turn daily check-ins into rewards and use weekly charts to see which habits are slipping.',
    stack:['JavaScript','Firestore','Firebase Auth']
  },
  {
    id:'quizme',name:'QuizMe',repo:'Quiz---Me',status:'Source available',
    title:'Programming Assessment & Recommendation System',
    problem:'Help learners choose what to practice next using quiz scores and topic history stored in MySQL.',
    stack:['Spring MVC','MySQL','JavaScript']
  },
  {
    id:'portfolio',name:'Portfolio',repo:'Portfolio_Bharath',status:'This site',
    title:'Personal Engineering Portfolio & Project Showcase',
    problem:'Connect each engineering decision to its code, test evidence and limitations in a keyboard-accessible case study.',
    stack:['HTML','CSS','JavaScript','Vercel']
  }
];

const icon = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
const link = (url, label, context) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${label} · ${context}">${label} ${icon('external')}</a>`;
function references(project, inStudy = false) {
  const {name,repo,demo,demoLabel,flow,evidence} = project;
  const source = 'https://github.com/bharathreddy55/' + repo;
  return `<div class="links">
    ${flow && !inStudy ? `<button class="study-link" data-study="${project.id}" aria-haspopup="dialog" aria-label="Read case study · ${name}">Read case study ${icon('arrow')}</button>` : ''}
    ${repo ? link(source,'GitHub',name) : ''}
    ${demo ? link('https://' + demo + '.vercel.app',demoLabel || 'Demo',name) : ''}
    ${inStudy && evidence ? link(source + '/tree/main/' + evidence,'Tests',name) : ''}
  </div>`;
}
function card(p) {
  return `<article id="${p.id}" class="card">
    <div class="card-top"><b>${p.icon ? `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${p.icon}"/></svg>` : ''}${p.name}</b>${p.status}</div>
    <h3>${p.title}</h3><p>${p.problem}</p>
    <div class="tags">${p.stack.map(tag => `<span>${tag}</span>`).join('')}</div>
    ${references(p)}
  </article>`;
}
const find = selector => document.querySelector(selector);
find('#featured').innerHTML = projects.filter(p => p.flow).map(card).join('');
find('#additional').innerHTML = projects.filter(p => !p.flow).map(card).join('');

const dialog = find('dialog');
function openCase(p) {
  const notes = [['Implementation',p.decisions],['Edge cases',p.edge],['Testing and validation',p.validation]];
  find('#study').innerHTML = `
    <h2 id="case-title">${p.name}</h2><p>${p.problem}</p>
    <figure><figcaption>Illustrative data flow</figcaption>
      <div class="flow">${p.flow.map(step => `<span>${step}</span>`).join(' → ')}</div>
    </figure>
    ${notes.map(([label,body]) => `<h3>${label}</h3><p>${body}</p>`).join('')}
    ${p.image ? `<figure><a href="${p.image}" target="_blank" rel="noopener"><img src="${p.image}" alt="GateLabs results showing 50% accuracy on two attempted questions, 0.67 marks and the topic breakdown"></a><figcaption>GateLabs browser test · Sample answers · Open image to enlarge ↗</figcaption></figure>` : ''}
    ${(p.details || []).map(([label,body]) => `<details><summary>${label}</summary><p>${body}</p></details>`).join('')}
    <h3>Limitations and next steps</h3><p>${p.limits}</p>${references(p,true)}`;
  dialog.showModal();
  dialog.scrollTop = 0;
}
find('#featured').addEventListener('click', event => {
  const button = event.target.closest('[data-study]');
  if (button) openCase(projects.find(p => p.id === button.dataset.study));
});
find('.bar button').onclick = () => dialog.close();
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

// A line engraving echoes the wireframe in the introduction.
find('.engraving').innerHTML = Array.from({length:48}, (_,i) =>
  `<ellipse rx="87" ry="43" transform="rotate(${i*3.75})"/>`).join('');

const credentials = [
  ['Aug 2025','Job simulation','Cybersecurity Analyst Job Simulation','TATA / Forage','Tata_Cybersecurity_Analyst','https://www.theforage.com/simulations/tata-group/cybersecurity-analyst-y94w','Program'],
  ['Jul 2025','Professional certification','OCI 2025 Certified Generative AI Professional','Oracle University','OCI_Generative_AI_Professional','https://mylearn.oracle.com/ou/learning-path/oracle-cloud-infrastructure-2025-certified-generative-ai-professional/141094','Course'],
  ['Jul 2025','Professional certificate','Google Cybersecurity Professional Certificate','Google / Coursera','Google_Cybersecurity_Professional','https://coursera.org/verify/professional-cert/S9ELSG7CTYKC'],
  ['Dec 2024','Internship','Full Stack Web Development Internship','Pantech Prolabs','Pantech_Full_Stack_Internship']
];
const courses = [
    ['Claude Code in Action','Anthropic','Claude_Code_in_Action','https://verify.skilljar.com/c/zfsd6wb3oo9b'],
    ['Claude Code 101','Anthropic','Claude_Code_101','https://verify.skilljar.com/c/3s4d9e9zojvn'],
    ['Claude 101','Anthropic','Claude_101','https://verify.skilljar.com/c/wmfnq2pmzfaa'],
    ['Introduction to Claude Cowork','Anthropic','Introduction_to_Claude_Cowork'],
    ['Generative AI Mastermind Course','Outskill','Generative_AI_Mastermind_Outskill']
];

function credential([name,issuer,pdf,url,label],date,category) {
  return `<article class="record">
    <div>
      ${date ? `<div class="category">${date} · ${category}</div>` : ''}
      <h3>${name}</h3>
      <p>${issuer}</p>
    </div>
    <div class="proof">
      ${link('Certificates/' + pdf + '.pdf','View PDF',name)}
      ${url ? link(url,label || 'Verify',name) : ''}
    </div>
  </article>`;
}
find('#credentials').innerHTML = `
  <div class="timeline">
    ${credentials.map(([date,category,...item]) => credential(item,date,category)).join('')}
  </div>
  <details class="courses">
    <summary>Course completions (${courses.length})</summary>
    ${courses.map(item => credential(item)).join('')}
  </details>`;

const menu = find('.menu');
function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', e => {
  if (!menu.contains(e.target)) setMenu(false);
});
document.addEventListener('focusin', e => {
  if (!e.target.closest('nav')) setMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});
function highlightSection() {
  for (const a of document.querySelectorAll('#links a')) {
    const box = find(a.hash).getBoundingClientRect();
    if (box.top <= 120 && box.bottom > 120) a.setAttribute('aria-current','location');
    else a.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',highlightSection,{passive:true});
highlightSection();


// Build the tube once. Duplicate the seam vertices so the wire grid wraps cleanly.
function knotMesh(sections, sides) {
  const {sin,cos,PI,hypot} = Math;
  const center = t => {
    const r = 2.35 + cos(3*t), a = 2*t + .33;
    return [r*cos(a), r*sin(a), 1.34*sin(3*t)];
  };
  const unit = v => v.map(n => n / hypot(...v));
  const cross = ([a,b,c],[x,y,z]) => [b*z-c*y,c*x-a*z,a*y-b*x];
  const vertices = [], indices = [];
  for (let i=0; i<=sections; i++) {
    const t = 2*PI*i/sections, point = center(t);
    const tangent = unit(center(t+.0001).map((n,k) => n-point[k]));
    const normal = unit(cross(tangent,[0,0,1]));
    const side = cross(tangent,normal);
    for (let j=0; j<=sides; j++) {
      const angle = 2*PI*j/sides + t;
      const radial = normal.map((n,k) => n*cos(angle)+side[k]*sin(angle));
      vertices.push(...point.map((p,k) => p+.68*radial[k]), ...radial, i, j);
      if (i<sections && j<sides) {
        const a = i*(sides+1)+j, b = a+sides+1;
        indices.push(a,b,b+1,a,b+1,a+1);
      }
    }
  }
  return {vertices:new Float32Array(vertices), indices:new Uint16Array(indices)};
}

function gpuKnot(gl) {
  const program = gl.createProgram();
  function attach(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  attach(gl.VERTEX_SHADER, `#version 300 es
    layout(location=0) in vec3 position;
    layout(location=1) in vec3 normal;
    layout(location=2) in vec2 grid;
    uniform mat3 rotation;
    out vec2 uv;
    out float brightness;
    void main() {
      vec3 p = rotation * position;
      vec3 n = rotation * normal;
      brightness = clamp(.54 + .14*p.z + dot(n,vec3(-.12,-.21,.15)),.14,1.);
      uv = grid;
      gl_Position = vec4(p.x*.21, .068-p.y*.227, -p.z*.22, 1.);
    }`);
  attach(gl.FRAGMENT_SHADER, `#version 300 es
    precision highp float;
    in vec2 uv;
    in float brightness;
    uniform float weight;
    out vec4 color;
    void main() {
      vec2 delta = max(fwidth(uv),vec2(.00001));
      vec2 distanceToLine = abs(fract(uv+.5)-.5) / delta;
      vec2 line = (1.-smoothstep(vec2(0.),vec2(weight),distanceToLine))
                  * (1.-smoothstep(vec2(.42),vec2(1.6),delta));
      vec3 base = vec3(.082+.09*brightness,.083,.078);
      color = vec4(mix(base,vec3(1.,.63,.39),max(line.x,line.y)*brightness),1.);
    }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.enable(gl.DEPTH_TEST);
  const rotation = gl.getUniformLocation(program,'rotation');
  const weight = gl.getUniformLocation(program,'weight');
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
  for (let k=0;k<3;k++) {
    gl.enableVertexAttribArray(k);
    gl.vertexAttribPointer(k,k===2?2:3,gl.FLOAT,false,32,k*12);
  }
  let count;
  return {
    resize(compact,ratio) {
      const mesh = compact ? knotMesh(144,20) : knotMesh(216,28);
      gl.bufferData(gl.ARRAY_BUFFER,mesh.vertices,gl.STATIC_DRAW);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,mesh.indices,gl.STATIC_DRAW);
      count = mesh.indices.length;
      gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);
      gl.uniform1f(weight,.52+.56*ratio);
    },
    draw(matrix) {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix3fv(rotation,false,matrix);
      gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0);
    }
  };
}

// A lighter mesh keeps the same interaction available without WebGL.
function canvasKnot(canvas) {
  const ctx = canvas.getContext('2d');
  const {vertices,indices} = knotMesh(114,16);
  const points = new Float32Array(vertices.length/8*3);
  const faces = Array.from({length:indices.length/6},(_,i) => ({
    corners:[0,1,2,5].map(n=>indices[i*6+n]*3), depth:0
  }));
  const shades = Array.from({length:64},(_,i)=>'rgba(255,161,100,'+(.17+i*.012)+')');
  return {
    resize(compact) {
      ctx.setTransform(canvas.width*.105,0,0,canvas.height*.1135,canvas.width/2,canvas.height*.466);
      ctx.lineWidth = compact ? .032 : .019;
    },
    draw(m) {
      ctx.clearRect(-6,-6,12,12);
      for(let i=0,j=0;i<vertices.length;i+=8,j+=3) {
        for(let k=0;k<3;k++) points[j+k]=m[k]*vertices[i]+m[3+k]*vertices[i+1]+m[6+k]*vertices[i+2];
      }
      for(const face of faces) {
        const c=face.corners;
        face.depth=(points[c[0]+2]+points[c[1]+2]+points[c[2]+2]+points[c[3]+2])/4;
      }
      faces.sort((a,b)=>a.depth-b.depth);
      ctx.fillStyle='#231715';
      for(const face of faces) {
        ctx.beginPath();
        for(const n of face.corners) ctx.lineTo(points[n],points[n+1]);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle=shades[Math.round(31+face.depth*7)];
        ctx.stroke();
      }
    }
  };
}

function animateKnot() {
  const plot = find('.plot'), control = find('.motion');
  let canvas = find('canvas');
  const gl = canvas.getContext('webgl2',{antialias:true});
  let renderer = gl && gpuKnot(gl);
  if (!renderer) {
    if (gl) {
      const replacement = canvas.cloneNode();
      canvas.replaceWith(replacement);
      canvas = replacement;
    }
    renderer = canvasKnot(canvas);
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduce.matches, visible = false, frame = 0, previous = 0;
  let phase = 0, x = 0, y = 0, targetX = 0, targetY = 0;
  const matrix = new Float32Array(9);
  function paint() {
    // Yaw and pitch turn the geometry in depth. A gentle roll keeps the silhouette moving.
    const yaw = phase + x, pitch = .35 + .17*Math.sin(phase*2) + y, roll = phase*.36;
    const a=Math.cos(yaw), b=Math.sin(yaw), c=Math.cos(pitch), d=Math.sin(pitch);
    const e=Math.cos(roll), f=Math.sin(roll);
    matrix.set([e*a-f*d*b, f*a+e*d*b, -c*b,
                -f*c, c*e, d,
                e*b+f*d*a, f*b-e*d*a, c*a]);
    renderer.draw(matrix);
  }
  function tick(now) {
    const dt = previous ? Math.min((now-previous)/1000,.05) : 0;
    previous = now;
    phase += dt * Math.PI / 38;
    const ease = 1-Math.exp(-6*dt);
    x += (targetX-x)*ease;
    y += (targetY-y)*ease;
    paint();
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    const active = visible && !paused && !document.hidden && !dialog.open && !gl?.isContextLost();
    if (active && !frame) frame = requestAnimationFrame(tick);
    if (!active && frame) {
      cancelAnimationFrame(frame);
      frame = previous = 0;
    }
  }
  function updateControl() {
    control.hidden = false;
    control.setAttribute('aria-label',paused ? 'Play rotation' : 'Pause rotation');
    control.querySelector('path').setAttribute('d',paused ? 'M6 4v16l13-8z' : 'M8 5v14M16 5v14');
    sync();
  }
  function resize() {
    const ratio = Math.min(devicePixelRatio,2);
    canvas.width = Math.round(plot.clientWidth*ratio);
    canvas.height = Math.round(plot.clientHeight*ratio);
    renderer.resize(plot.clientWidth<350,ratio);
    paint();
  }
  plot.addEventListener('pointermove',event=>{
    if (event.pointerType==='touch' || paused) return;
    const box = plot.getBoundingClientRect();
    targetX = ((event.clientX-box.left)/box.width-.5)*1.15;
    targetY = (.5-(event.clientY-box.top)/box.height)*.86;
  });
  plot.addEventListener('pointerleave',()=>{targetX=targetY=0});
  control.onclick = () => { paused = !paused; updateControl(); };
  reduce.addEventListener('change',()=>{paused=reduce.matches; updateControl()});
  document.addEventListener('visibilitychange',sync);
  new MutationObserver(sync).observe(dialog,{attributes:true,attributeFilter:['open']});
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(plot);
  new ResizeObserver(resize).observe(plot);
  canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();sync()});
  canvas.addEventListener('webglcontextrestored',()=>{renderer=gpuKnot(gl);resize();sync()});
  updateControl();
}
animateKnot();
