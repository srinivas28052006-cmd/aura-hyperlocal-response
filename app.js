/* ==========================================================================
   AURA: HYPERLOCAL EMERGENCY RESPONSE PLATFORM - APPLICATION LOGIC
   THEME: LIGHT CREAM BACKGROUND WITH BURGUNDY CARDS
   ========================================================================== */

/* ==========================================================================
   1. GLOBAL STATE & DATA STRUCTURES
   ========================================================================== */
let currentRole = 'admin'; // 'admin' | 'user' | 'ambulance'

let incidents = [
  {
    id: 'INC-2026-9902',
    title: 'Metro Station Severe Cardiac & Smoke Emergency',
    type: 'Medical & Ambulance Request',
    category: 'ambulance',
    location: 'Metro Central Station - Gate 4',
    gridPos: { x: -10, z: 6 },
    severity: 'CRITICAL',
    tier: 'TIER 1 ACTIVE',
    tierCode: 1,
    assigned: 'Ambulance Unit #104, Fire Squad #03',
    nssAssigned: null,
    eta: '3 mins',
    timerSeconds: 90,
    maxTimer: 90,
    timerActive: true,
    timerSpeed: 1,
    status: 'En Route',
    timestamp: '15:22:10',
    description: '1 male patient in cardiac shock + platform smoke. Immediate ambulance dispatch requested.',
    aiReasoning: 'Critical cardiac crisis & air toxicity. Immediate Tier 1 Ambulance dispatch with Tier 2 NSS standby.'
  },
  {
    id: 'INC-2026-8849',
    title: 'Multi-Vehicle Highway Collision',
    type: 'Medical & Road Accident',
    category: 'road',
    location: 'Outer Ring Road Flyover Km 14',
    gridPos: { x: 16, z: -14 },
    severity: 'HIGH',
    tier: 'TIER 1 ACTIVE',
    tierCode: 1,
    assigned: 'Traffic Police Unit 08, Patrol #12',
    nssAssigned: null,
    eta: '5 mins',
    timerSeconds: 45,
    maxTimer: 90,
    timerActive: true,
    timerSpeed: 1,
    status: 'En Route',
    timestamp: '15:18:45',
    description: '2 sedans collided near exit 3. Fuel spill detected on asphalt lane.',
    aiReasoning: 'Medium-high severity. Traffic rerouting requested; local NSS squad alerted for traffic perimeter.'
  },
  {
    id: 'INC-2026-7712',
    title: 'Silent Guardian Duress Signal',
    type: 'Personal Safety',
    category: 'duress',
    location: 'Tech Park Alleyway North',
    gridPos: { x: -20, z: -12 },
    severity: 'CRITICAL',
    tier: 'TIER 2 ESCALATED',
    tierCode: 2,
    assigned: 'Police Rapid Response Unit 02',
    nssAssigned: 'NSS Tech Squad Alpha (12 Volunteers)',
    eta: '1 min',
    timerSeconds: 0,
    maxTimer: 90,
    timerActive: false,
    timerSpeed: 1,
    status: 'Tier 2 Escalated',
    timestamp: '15:10:02',
    description: 'Mobile App SOS panic sequence with rapid heart-rate pulse spike (165 bpm).',
    aiReasoning: 'Tier 1 unacknowledged at 90s mark. Automatic fail-safe triggered -> NSS Campus Safety volunteers dispatched.'
  },
  {
    id: 'INC-2026-6540',
    title: 'Crowd Density Stampede Risk',
    type: 'Crowd Surge',
    category: 'stampede',
    location: 'University Auditorium Gate B',
    gridPos: { x: 8, z: 18 },
    severity: 'MEDIUM',
    tier: 'RESOLVED',
    tierCode: 0,
    assigned: 'Campus Security, NSS Team Beta',
    nssAssigned: 'NSS Team Beta (8 Volunteers)',
    eta: 'Arrived',
    timerSeconds: 0,
    maxTimer: 90,
    timerActive: false,
    timerSpeed: 1,
    status: 'Resolved',
    timestamp: '14:50:30',
    description: 'Concert exit surge reached 8.8 persons/m². Crowd control gates deployed.',
    aiReasoning: 'Resolved via NSS volunteer crowd redirection barricades.'
  }
];

const stations = [
  { id: 'ST-01', name: 'Apollo Emergency Medical Hub', type: 'hospital', icon: 'fa-hospital', color: 0x2ecc71, gridPos: { x: -26, z: -20 } },
  { id: 'ST-02', name: 'Central District Police HQ', type: 'police', icon: 'fa-shield-halved', color: 0xb82f49, gridPos: { x: 22, z: 20 } },
  { id: 'NSS-01', name: 'NSS Volunteer Camp Alpha', type: 'nss', icon: 'fa-users-gear', color: 0xf4b93c, gridPos: { x: -4, z: -15 } },
  { id: 'NSS-02', name: 'NSS Community Relief Hub Beta', type: 'nss', icon: 'fa-hand-holding-hand', color: 0xf4b93c, gridPos: { x: 14, z: 10 } }
];

const nssVolunteersList = [
  { id: 'VOL-881', name: 'Aarav Sharma', role: 'Team Lead', dept: 'B.Tech CSE Year 4', skill: 'Certified First Responder & CPR', dist: '0.3 km away', selected: true },
  { id: 'VOL-882', name: 'Priya Verma', role: 'Medic Squad', dept: 'Biomedical Engineering', skill: 'Trauma & Wound Care Specialist', dist: '0.4 km away', selected: true },
  { id: 'VOL-883', name: 'Rohan Kulkarni', role: 'Logistics Lead', dept: 'Mechanical Engineering', skill: 'Crowd Control & Search Rescue', dist: '0.6 km away', selected: true },
  { id: 'VOL-884', name: 'Sneha Patel', role: 'Comms Specialist', dept: 'Electronics & Comm', skill: 'HAM Radio Operator & Field Comms', dist: '0.7 km away', selected: false },
  { id: 'VOL-885', name: 'Vikram Reddy', role: 'Field Squad', dept: 'Civil Engineering', skill: 'Debris Clearance & Rescue Tech', dist: '0.9 km away', selected: false }
];

let selectedIncidentId = 'INC-2026-9902';
let currentTableFilter = 'all';
let audioSFXEnabled = true;

/* ==========================================================================
   2. ROLE SWITCHER GATEWAY ENGINE
   ========================================================================== */
function selectRole(role) {
  currentRole = role;
  playSFX('click');
  
  document.body.className = `role-${role} text-cream-100 font-sans antialiased selection:bg-burgundy-900 selection:text-cream-100`;
  
  const badgeText = document.getElementById('current-role-badge-text');
  const badgeIcon = document.getElementById('current-role-badge-icon');
  
  if(badgeText && badgeIcon) {
    if(role === 'admin') {
      badgeText.innerText = 'ADMIN VIEW';
      badgeIcon.innerHTML = `<i class="fa-solid fa-user-gear text-cream-300"></i>`;
    } else if(role === 'user') {
      badgeText.innerText = 'USER / SOS PORTAL';
      badgeIcon.innerHTML = `<i class="fa-solid fa-user-shield text-cream-300"></i>`;
    } else if(role === 'ambulance') {
      badgeText.innerText = 'AMBULANCE HUD';
      badgeIcon.innerHTML = `<i class="fa-solid fa-truck-medical text-emerald-400"></i>`;
    }
  }

  const modal = document.getElementById('login-gateway-modal');
  if(modal) {
    modal.classList.add('hidden');
  }

  if(role === 'ambulance') {
    selectIncident('INC-2026-9902');
  } else if(role === 'admin') {
    reset3DCamera();
  }
}

function openLoginGateway() {
  playSFX('click');
  const modal = document.getElementById('login-gateway-modal');
  if(modal) {
    modal.classList.remove('hidden');
  }
}

/* ==========================================================================
   3. WEB AUDIO API SYNTHESIZER SOUND ENGINE
   ========================================================================== */
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function initAudio() {
  if(!audioCtx) {
    audioCtx = new AudioContext();
  }
  if(audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function toggleAudioSFX() {
  audioSFXEnabled = !audioSFXEnabled;
  const statusText = document.getElementById('sfx-status-text');
  const sfxIcon = document.getElementById('sfx-icon');
  const sfxIconMob = document.getElementById('sfx-icon-mob');

  if(audioSFXEnabled) {
    if(statusText) {
      statusText.innerText = 'ON';
      statusText.className = 'text-emerald-400';
    }
    if(sfxIcon) sfxIcon.className = 'fa-solid fa-volume-high text-cream-300';
    if(sfxIconMob) sfxIconMob.className = 'fa-solid fa-volume-high';
    playSFX('click');
  } else {
    if(statusText) {
      statusText.innerText = 'OFF';
      statusText.className = 'text-cream-500';
    }
    if(sfxIcon) sfxIcon.className = 'fa-solid fa-volume-xmark text-cream-500';
    if(sfxIconMob) sfxIconMob.className = 'fa-solid fa-volume-xmark';
  }
}

function playSFX(type) {
  if(!audioSFXEnabled) return;
  try {
    initAudio();
    const now = audioCtx.currentTime;

    if(type === 'click') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(300, now + 0.04);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.04);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    } else if(type === 'alert') {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.setValueAtTime(880, now + 0.1);
      osc.frequency.setValueAtTime(520, now + 0.2);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if(type === 'escalation') {
      for(let i=0; i<2; i++) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(650 + i*180, now);
        osc.frequency.linearRampToValueAtTime(1300 + i*180, now + 0.25);
        osc.frequency.linearRampToValueAtTime(650 + i*180, now + 0.5);
        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.5);
      }
    } else if(type === 'success') {
      [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx*0.07);
        gain.gain.setValueAtTime(0.12, now + idx*0.07);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx*0.07 + 0.22);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + idx*0.07);
        osc.stop(now + idx*0.07 + 0.22);
      });
    }
  } catch(e) {
    console.warn('Audio SFX context init:', e);
  }
}

/* ==========================================================================
   4. THREE.JS 3D CITY MAP ENGINE
   ========================================================================== */
let scene, camera, renderer, controls;
let mapPins3DGroup, gridHelper;
let ambulanceVehicleMesh = null;
let ambulanceProgress = 0;
const pin3DMeshMap = new Map();

function init3DMap() {
  const container = document.getElementById('canvas-3d-container');
  if(!container || typeof THREE === 'undefined') return;
  const width = container.clientWidth || 600;
  const height = container.clientHeight || 480;

  // 1. Scene Setup - Light Cream Background
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf5efe6);
  scene.fog = new THREE.FogExp2(0xf5efe6, 0.01);

  // 2. Camera Setup (Isometric View)
  camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
  camera.position.set(38, 38, 48);

  // 3. Renderer Setup
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  // 4. Orbit Controls
  if(typeof THREE.OrbitControls !== 'undefined') {
    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.maxPolarAngle = Math.PI / 2.1;
    controls.minDistance = 15;
    controls.maxDistance = 110;
    controls.target.set(0, 0, 0);
  }

  // 5. Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0x7a182b, 0.8);
  dirLight.position.set(30, 50, 20);
  dirLight.castShadow = true;
  scene.add(dirLight);

  const redPointLight = new THREE.PointLight(0xe53c55, 1.3, 50);
  redPointLight.position.set(-10, 8, 6);
  scene.add(redPointLight);

  // 6. Grid Helper (Deep Burgundy Grid Lines on Light Cream)
  gridHelper = new THREE.GridHelper(90, 45, 0x7a182b, 0xc49a6c);
  gridHelper.position.y = -0.01;
  scene.add(gridHelper);

  // Ground Plane Mesh
  const groundGeo = new THREE.PlaneGeometry(120, 120);
  const groundMat = new THREE.MeshStandardMaterial({
    color: 0xe8ddcc,
    roughness: 0.7,
    metalness: 0.1,
  });
  const groundMesh = new THREE.Mesh(groundGeo, groundMat);
  groundMesh.rotation.x = -Math.PI / 2;
  groundMesh.receiveShadow = true;
  scene.add(groundMesh);

  // 7. Generate 3D Smart City Buildings Layout
  buildSmartCity3DGeometry();

  // 8. Add Animated 3D Moving Ambulance Mesh
  create3DAmbulanceVehicle();

  // 9. Add Incident & Station 3D Pins
  mapPins3DGroup = new THREE.Group();
  scene.add(mapPins3DGroup);
  update3DPinsOnMap();

  // 10. Window Resize Listener
  window.addEventListener('resize', onWindowResize);

  // 11. Animation Loop
  animate3DScene();
}

// Build 3D City Buildings in Burgundy with Cream outlines
function buildSmartCity3DGeometry() {
  const buildingGroup = new THREE.Group();
  
  const buildingMat = new THREE.MeshStandardMaterial({
    color: 0x380a14,
    roughness: 0.3,
    metalness: 0.7,
    transparent: true,
    opacity: 0.9
  });

  const wireframeMat = new THREE.LineBasicMaterial({
    color: 0xf4ebd9,
    transparent: true,
    opacity: 0.5
  });

  const gridCoords = [
    { x: -28, z: -10, w: 8, h: 12, d: 8 },
    { x: -28, z: 10, w: 7, h: 18, d: 7 },
    { x: -15, z: -25, w: 10, h: 14, d: 8 },
    { x: -15, z: 22, w: 8, h: 10, d: 10 },
    { x: 0, z: -25, w: 9, h: 22, d: 9 },
    { x: 0, z: 25, w: 11, h: 16, d: 7 },
    { x: 18, z: -25, w: 8, h: 15, d: 8 },
    { x: 18, z: -5, w: 9, h: 26, d: 9 },
    { x: 18, z: 22, w: 8, h: 12, d: 8 },
    { x: 30, z: 0, w: 10, h: 19, d: 10 },
    { x: -5, z: 0, w: 6, h: 8, d: 6 },
    { x: 5, z: -8, w: 7, h: 14, d: 7 },
  ];

  gridCoords.forEach(b => {
    const geo = new THREE.BoxGeometry(b.w, b.h, b.d);
    const mesh = new THREE.Mesh(geo, buildingMat);
    mesh.position.set(b.x, b.h / 2, b.z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    buildingGroup.add(mesh);

    const edges = new THREE.EdgesGeometry(geo);
    const wireframe = new THREE.LineSegments(edges, wireframeMat);
    wireframe.position.copy(mesh.position);
    buildingGroup.add(wireframe);
  });

  scene.add(buildingGroup);
}

// Create 3D Moving Ambulance Vehicle
function create3DAmbulanceVehicle() {
  ambulanceVehicleMesh = new THREE.Group();

  // White Ambulance Body
  const bodyGeo = new THREE.BoxGeometry(2.4, 1.4, 4.0);
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xfdfbf7, roughness: 0.3 });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.position.y = 0.8;
  ambulanceVehicleMesh.add(bodyMesh);

  // Burgundy Red Cross / Stripe
  const stripeGeo = new THREE.BoxGeometry(2.5, 0.4, 1.2);
  const stripeMat = new THREE.MeshStandardMaterial({ color: 0xe53c55, emissive: 0xe53c55, emissiveIntensity: 0.6 });
  const stripeMesh = new THREE.Mesh(stripeGeo, stripeMat);
  stripeMesh.position.set(0, 0.8, 0);
  ambulanceVehicleMesh.add(stripeMesh);

  // Flashing Beacon Light
  const beaconGeo = new THREE.SphereGeometry(0.35, 16, 16);
  const beaconMat = new THREE.MeshStandardMaterial({ color: 0xe53c55, emissive: 0xe53c55, emissiveIntensity: 0.9 });
  const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
  beaconMesh.name = 'beacon';
  beaconMesh.position.set(0, 1.7, 0.5);
  ambulanceVehicleMesh.add(beaconMesh);

  ambulanceVehicleMesh.position.set(-26, 0, -20);
  scene.add(ambulanceVehicleMesh);
}

// Update 3D Pins in Scene
function update3DPinsOnMap() {
  if(!mapPins3DGroup) return;
  while(mapPins3DGroup.children.length > 0) {
    mapPins3DGroup.remove(mapPins3DGroup.children[0]);
  }
  pin3DMeshMap.clear();

  incidents.forEach(inc => {
    const pinGroup = new THREE.Group();
    pinGroup.position.set(inc.gridPos.x, 3.5, inc.gridPos.y);

    let colorHex = 0x7a182b;
    if(inc.severity === 'CRITICAL') colorHex = 0xe53c55;
    else if(inc.severity === 'HIGH') colorHex = 0xf4b93c;

    const gemGeo = new THREE.OctahedronGeometry(1.6);
    const gemMat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: 0.7,
      roughness: 0.2,
      metalness: 0.8
    });
    const gemMesh = new THREE.Mesh(gemGeo, gemMat);
    gemMesh.name = 'gem';
    pinGroup.add(gemMesh);

    const beamGeo = new THREE.CylinderGeometry(0.1, 0.8, 7, 16);
    const beamMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.35
    });
    const beamMesh = new THREE.Mesh(beamGeo, beamMat);
    beamMesh.position.y = -2;
    pinGroup.add(beamMesh);

    const ringGeo = new THREE.RingGeometry(1.2, 2.2, 32);
    const ringMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.y = -3.4;
    pinGroup.add(ringMesh);

    mapPins3DGroup.add(pinGroup);
    pin3DMeshMap.set(inc.id, pinGroup);
  });

  stations.forEach(st => {
    const stGroup = new THREE.Group();
    stGroup.position.set(st.gridPos.x, 2.5, st.gridPos.y);

    const boxGeo = new THREE.BoxGeometry(1.8, 1.8, 1.8);
    const boxMat = new THREE.MeshStandardMaterial({
      color: st.color,
      emissive: st.color,
      emissiveIntensity: 0.5
    });
    const boxMesh = new THREE.Mesh(boxGeo, boxMat);
    stGroup.add(boxMesh);

    mapPins3DGroup.add(stGroup);
  });

  renderHTMLLabelPins();
}

// Render HTML Label Pins Overlaid on 3D Screen Coordinates
function renderHTMLLabelPins() {
  const container = document.getElementById('map-labels-overlay');
  if(!container) return;
  container.innerHTML = '';

  incidents.forEach(inc => {
    const labelDiv = document.createElement('div');
    labelDiv.className = 'map-3d-label';
    labelDiv.id = `label-pin-${inc.id}`;
    
    let borderClass = 'border-cream-300/50 bg-burgundy-950/90 text-cream-200';
    if(inc.severity === 'CRITICAL') borderClass = 'border-burgundy-400 bg-burgundy-950/90 text-cream-100 pulse-glow-crimson';
    else if(inc.severity === 'HIGH') borderClass = 'border-amber-400 bg-burgundy-950/90 text-amber-300';

    labelDiv.innerHTML = `
      <div onclick="selectIncident('${inc.id}')" class="px-2.5 py-1 rounded-lg border text-[11px] font-orbitron font-bold flex items-center gap-1.5 shadow-lg backdrop-blur-md ${borderClass}">
        <i class="fa-solid fa-triangle-exclamation"></i>
        <span>${inc.id}</span>
      </div>
    `;
    container.appendChild(labelDiv);
  });

  stations.forEach(st => {
    const stDiv = document.createElement('div');
    stDiv.className = 'map-3d-label';
    stDiv.id = `label-pin-${st.id}`;
    
    let colorClass = 'text-emerald-400 border-emerald-500/50';
    if(st.type === 'police') colorClass = 'text-burgundy-300 border-burgundy-400/50';
    else if(st.type === 'nss') colorClass = 'text-amber-300 border-amber-400/50';

    stDiv.innerHTML = `
      <div class="px-2 py-0.5 rounded-md border text-[10px] font-orbitron bg-burgundy-950/85 backdrop-blur-md flex items-center gap-1 ${colorClass}">
        <i class="fa-solid ${st.icon}"></i>
        <span>${st.name.split(' ')[0]}</span>
      </div>
    `;
    container.appendChild(stDiv);
  });

  updateHTMLLabelPositions();
}

// Synchronize HTML Overlay Labels with 3D Camera Projection
function updateHTMLLabelPositions() {
  if(!camera || !renderer) return;

  const tempVector = new THREE.Vector3();

  incidents.forEach(inc => {
    const label = document.getElementById(`label-pin-${inc.id}`);
    if(label) {
      tempVector.set(inc.gridPos.x, 5.5, inc.gridPos.y);
      tempVector.project(camera);

      const x = (tempVector.x * 0.5 + 0.5) * renderer.domElement.clientWidth;
      const y = (-(tempVector.y * 0.5) + 0.5) * renderer.domElement.clientHeight;

      label.style.left = `${x}px`;
      label.style.top = `${y}px`;
      label.style.display = (tempVector.z < 1) ? 'block' : 'none';
    }
  });

  stations.forEach(st => {
    const label = document.getElementById(`label-pin-${st.id}`);
    if(label) {
      tempVector.set(st.gridPos.x, 4.0, st.gridPos.y);
      tempVector.project(camera);

      const x = (tempVector.x * 0.5 + 0.5) * renderer.domElement.clientWidth;
      const y = (-(tempVector.y * 0.5) + 0.5) * renderer.domElement.clientHeight;

      label.style.left = `${x}px`;
      label.style.top = `${y}px`;
      label.style.display = (tempVector.z < 1) ? 'block' : 'none';
    }
  });
}

// 3D Render Animation Loop with Vehicle Motion
function animate3DScene() {
  requestAnimationFrame(animate3DScene);

  if(mapPins3DGroup) {
    mapPins3DGroup.children.forEach(group => {
      const gem = group.getObjectByName('gem');
      if(gem) {
        gem.rotation.y += 0.02;
        gem.position.y = Math.sin(Date.now() * 0.003) * 0.3;
      }
    });
  }

  if(ambulanceVehicleMesh) {
    ambulanceProgress += 0.005;
    if(ambulanceProgress > 1) ambulanceProgress = 0;

    const startX = -26, startZ = -20;
    const endX = -10, endZ = 6;

    ambulanceVehicleMesh.position.x = startX + (endX - startX) * ambulanceProgress;
    ambulanceVehicleMesh.position.z = startZ + (endZ - startZ) * ambulanceProgress;

    const beacon = ambulanceVehicleMesh.getObjectByName('beacon');
    if(beacon) {
      beacon.material.emissiveIntensity = Math.sin(Date.now() * 0.01) > 0 ? 1.0 : 0.1;
    }
  }

  if(controls) controls.update();
  if(renderer && scene && camera) {
    renderer.render(scene, camera);
    updateHTMLLabelPositions();
  }
}

function onWindowResize() {
  const container = document.getElementById('canvas-3d-container');
  if(!container || !renderer || !camera) return;
  camera.aspect = container.clientWidth / container.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(container.clientWidth, container.clientHeight);
}

// Camera Controls
function reset3DCamera() {
  playSFX('click');
  gsapAnimateCamera({ x: 38, y: 38, z: 48 }, { x: 0, y: 0, z: 0 });
}

function topView3DCamera() {
  playSFX('click');
  gsapAnimateCamera({ x: 0, y: 65, z: 1 }, { x: 0, y: 0, z: 0 });
}

function toggleRadarGrid() {
  playSFX('click');
  if(gridHelper) gridHelper.visible = !gridHelper.visible;
}

function gsapAnimateCamera(targetCamPos, targetLookAt) {
  if(!camera || !controls) return;
  const startCam = { x: camera.position.x, y: camera.position.y, z: camera.position.z };
  const startLook = { x: controls.target.x, y: controls.target.y, z: controls.target.z };
  
  let progress = 0;
  const duration = 30;
  function step() {
    progress++;
    const ease = progress / duration;
    camera.position.x = startCam.x + (targetCamPos.x - startCam.x) * ease;
    camera.position.y = startCam.y + (targetCamPos.y - startCam.y) * ease;
    camera.position.z = startCam.z + (targetCamPos.z - startCam.z) * ease;
    
    controls.target.x = startLook.x + (targetLookAt.x - startLook.x) * ease;
    controls.target.y = startLook.y + (targetLookAt.y - startLook.y) * ease;
    controls.target.z = startLook.z + (targetLookAt.z - startLook.z) * ease;

    if(progress < duration) requestAnimationFrame(step);
  }
  step();
}

/* ==========================================================================
   5. AMBULANCE RESPONDER COCKPIT LOGIC (ACCEPT / REJECT)
   ========================================================================== */
function ambulanceAcceptDispatch() {
  playSFX('success');
  const inc = incidents.find(i => i.id === 'INC-2026-9902');
  if(inc) {
    inc.tier = 'TIER 1 ACKNOWLEDGED';
    inc.status = 'Ambulance En Route';
    inc.timerActive = false;
  }

  const statusText = document.getElementById('ambulance-unit-status');
  if(statusText) {
    statusText.innerText = 'TIER 1 ACKNOWLEDGED - EN ROUTE TO METRO GATE 4';
    statusText.className = 'text-emerald-400 font-bold ml-1 animate-pulse';
  }

  const card = document.getElementById('ambulance-dispatch-card');
  if(card) {
    card.className = 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-center glass-panel-emerald p-5 rounded-xl border border-emerald-500/60 pulse-glow-cream';
  }

  const ackStatus = document.getElementById('tier1-ack-status');
  if(ackStatus) {
    ackStatus.innerText = 'ACKNOWLEDGED BY AMBULANCE #104';
    ackStatus.className = 'text-emerald-400 font-bold';
  }

  const badgeStatus = document.getElementById('tier-badge-status');
  if(badgeStatus) {
    badgeStatus.innerText = 'TIER 1 ACKNOWLEDGED';
    badgeStatus.className = 'px-4 py-2 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 font-orbitron font-black text-sm tracking-wider shadow-neon-cyan';
  }

  alert('🚑 DISPATCH ACKNOWLEDGED!\n\nAmbulance Unit #104 status updated to EN ROUTE. Live Siren and Priority Traffic Clearance signal transmitted.');
  renderIncidentsTable();
  updateQuickStats();
}

function ambulanceRejectDispatch() {
  playSFX('escalation');
  const inc = incidents.find(i => i.id === 'INC-2026-9902');
  if(inc) {
    inc.timerSeconds = 0;
    inc.timerActive = false;
    triggerTier2EscalationState(inc);
  }

  const statusText = document.getElementById('ambulance-unit-status');
  if(statusText) {
    statusText.innerText = 'REJECTED / UNABLE TO RESPOND -> CASCADED TO TIER 2';
    statusText.className = 'text-burgundy-400 font-bold ml-1';
  }

  alert('⚠️ DISPATCH REJECTED BY AMBULANCE #104!\n\nAutomated Fail-safe engaged: Emergency alert immediately escalated to Tier 2 Hyperlocal NSS Volunteer Squads.');
  openVolunteerModal();
}

/* ==========================================================================
   6. INTERACTIVE TACTICAL DRAWER & SELECTION LOGIC
   ========================================================================== */
function selectIncident(incId) {
  selectedIncidentId = incId;
  playSFX('click');
  const inc = incidents.find(i => i.id === incId);
  if(!inc) return;

  const drawerIncId = document.getElementById('drawer-inc-id');
  const drawerTitle = document.getElementById('drawer-title');
  const drawerLocation = document.getElementById('drawer-location');
  const drawerAssigned = document.getElementById('drawer-assigned');
  const drawerNssCamp = document.getElementById('drawer-nss-camp');
  const drawerAiRec = document.getElementById('drawer-ai-rec');

  if(drawerIncId) drawerIncId.innerText = inc.id;
  if(drawerTitle) drawerTitle.innerText = inc.title;
  if(drawerLocation) drawerLocation.innerHTML = `<i class="fa-solid fa-location-dot text-cream-300"></i> ${inc.location}`;
  if(drawerAssigned) drawerAssigned.innerText = inc.assigned;
  if(drawerNssCamp) drawerNssCamp.innerText = inc.nssAssigned || 'NSS Camp Alpha (0.4 km)';
  if(drawerAiRec) drawerAiRec.innerText = inc.aiReasoning.substring(0, 45) + '...';

  const sevBadge = document.getElementById('drawer-severity-badge');
  if(sevBadge) {
    sevBadge.innerText = inc.severity;
    if(inc.severity === 'CRITICAL') {
      sevBadge.className = 'px-2 py-0.5 rounded text-[10px] font-orbitron font-bold bg-burgundy-900/80 text-cream-200 border border-burgundy-500/50 uppercase';
    } else {
      sevBadge.className = 'px-2 py-0.5 rounded text-[10px] font-orbitron font-bold bg-amber-500/30 text-amber-300 border border-amber-500/50 uppercase';
    }
  }

  const statusBadge = document.getElementById('drawer-status-badge');
  if(statusBadge) statusBadge.innerText = inc.tier;

  gsapAnimateCamera(
    { x: inc.gridPos.x + 18, y: 18, z: inc.gridPos.y + 18 },
    { x: inc.gridPos.x, y: 0, z: inc.gridPos.y }
  );
}

function centerOnIncidentInDrawer() {
  if(selectedIncidentId) selectIncident(selectedIncidentId);
}

function triggerManualEscalateFromDrawer() {
  playSFX('escalation');
  forceEscalateTier2();
}

/* ==========================================================================
   7. SOS & MULTI-ALERT SIMULATOR (AGENTIC AI TRIAGE)
   ========================================================================== */
const presetAlerts = {
  ambulance: {
    text: 'CRITICAL: Severe Ambulance Request at Metro Station Gate 4. Patient in cardiac shock + platform smoke evacuation.',
    type: 'Medical & Ambulance Request',
    location: 'Metro Central Station - Gate 4',
    severity: 'CRITICAL',
    category: 'ambulance',
    gridPos: { x: -10, z: 6 }
  },
  road: {
    text: 'HIGH: Multi-vehicle collision on Outer Ring Road Flyover. Two sedans impacted, fuel leakage reported. Passenger trapped.',
    type: 'Medical & Road Accident',
    location: 'Outer Ring Road Flyover Km 14',
    severity: 'HIGH',
    category: 'road',
    gridPos: { x: 16, z: -14 }
  },
  duress: {
    text: 'DUPLICATE ALERT: Silent Guardian Panic button activated from App User #8841. Heart rate pulse 165 bpm. Zero motion in 45s.',
    type: 'Personal Safety',
    location: 'Tech Park Alleyway North',
    severity: 'CRITICAL',
    category: 'duress',
    gridPos: { x: -20, z: -12 }
  },
  stampede: {
    text: 'CROWD DENSITY WARNING: Stadium Gate 3 camera feed detects 9.2 persons/m². Bottleneck exit risk escalating.',
    type: 'Crowd Surge',
    location: 'University Auditorium Gate B',
    severity: 'MEDIUM',
    category: 'stampede',
    gridPos: { x: 8, z: 18 }
  }
};

function triggerPresetAlert(key) {
  const data = presetAlerts[key];
  if(!data) return;
  const input = document.getElementById('custom-sos-input');
  if(input) input.value = data.text;
  runAgenticAiTriage(data);
}

function runCustomAiTriage(presetData = null) {
  const input = document.getElementById('custom-sos-input');
  const inputText = input ? input.value.trim() : '';
  if(!inputText) {
    alert('Please select a scenario or type custom alert text.');
    return;
  }

  playSFX('alert');

  const terminal = document.getElementById('ai-terminal-output');
  const status = document.getElementById('ai-triage-status');

  if(status) {
    status.innerHTML = `<span class="w-2 h-2 rounded-full bg-cream-300 animate-ping"></span> PROCESSING...`;
    status.className = 'text-cream-300 font-bold flex items-center gap-1';
  }

  if(terminal) terminal.innerHTML = '';
  
  const steps = [
    `[00:00.1] <span class="text-cream-300">RECEIVING TELEMETRY & SOS NLP FEED...</span>`,
    `[00:00.4] <span class="text-cream-200">Extracting Entity: Text length ${inputText.length} chars. Severity Score: 0.94</span>`,
    `[00:00.8] <span class="text-amber-300">Geofencing 1.5km Radius: Found 2 Hospitals, 1 Police HQ, 2 NSS Camps.</span>`,
    `[00:01.2] <span class="text-amber-200">Assigning Tier 1 Priority: Ambulance #104 & Emergency Responders Dispatched.</span>`,
    `[00:01.5] <span class="text-emerald-400 font-bold">✓ TRIAGE COMPLETE: Tier 1 Activated. 90-sec fail-safe countdown started.</span>`
  ];

  let stepIdx = 0;
  const interval = setInterval(() => {
    if(stepIdx < steps.length) {
      if(terminal) {
        const div = document.createElement('div');
        div.innerHTML = steps[stepIdx];
        terminal.appendChild(div);
        terminal.scrollTop = terminal.scrollHeight;
      }
      playSFX('click');
      stepIdx++;
    } else {
      clearInterval(interval);
      if(status) {
        status.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span> ONLINE`;
        status.className = 'text-emerald-400 flex items-center gap-1';
      }

      if(!presetData) {
        const newId = `INC-2026-${Math.floor(1000 + Math.random() * 9000)}`;
        const newInc = {
          id: newId,
          title: inputText.substring(0, 35) + '...',
          type: 'Dynamic AI Triage',
          category: 'ambulance',
          location: 'Campus Zone 2',
          gridPos: { x: (Math.random() - 0.5) * 30, z: (Math.random() - 0.5) * 30 },
          severity: 'CRITICAL',
          tier: 'TIER 1 ACTIVE',
          tierCode: 1,
          assigned: 'Ambulance Unit #104',
          nssAssigned: null,
          eta: '4 mins',
          timerSeconds: 90,
          maxTimer: 90,
          timerActive: true,
          timerSpeed: 1,
          status: 'En Route',
          timestamp: new Date().toLocaleTimeString(),
          description: inputText,
          aiReasoning: 'Parsed custom emergency feed. Tier 1 dispatch initiated.'
        };
        incidents.unshift(newInc);
        update3DPinsOnMap();
        renderIncidentsTable();
        updateQuickStats();
        selectIncident(newId);
      }
    }
  }, 350);
}

/* ==========================================================================
   8. 2-TIER CASCADING ESCALATION COUNTDOWN TIMER ENGINE
   ========================================================================== */
let timerInterval = null;

function startCascadingTimer() {
  if(timerInterval) clearInterval(timerInterval);

  timerInterval = setInterval(() => {
    const activeInc = incidents.find(i => i.id === 'INC-2026-9902');
    if(!activeInc || !activeInc.timerActive) return;

    activeInc.timerSeconds -= activeInc.timerSpeed;

    if(activeInc.timerSeconds <= 0) {
      activeInc.timerSeconds = 0;
      activeInc.timerActive = false;
      triggerTier2EscalationState(activeInc);
    }

    renderTimerUI(activeInc);
  }, 1000);
}

function renderTimerUI(inc) {
  const timerText = document.getElementById('timer-text');
  const progressBar = document.getElementById('timer-progress-bar');
  
  if(!timerText || !progressBar) return;

  timerText.innerText = `${inc.timerSeconds}s`;
  const pct = (inc.timerSeconds / inc.maxTimer) * 100;
  progressBar.style.width = `${pct}%`;

  if(inc.timerSeconds <= 15) {
    timerText.className = 'text-xl text-burgundy-400 font-black animate-pulse';
    progressBar.className = 'h-full rounded-full bg-burgundy-500 transition-all duration-300';
  } else if(inc.timerSeconds <= 45) {
    timerText.className = 'text-xl text-amber-300 font-black';
  } else {
    timerText.className = 'text-xl text-cream-300 font-black';
  }
}

function speedUpTimer() {
  playSFX('click');
  const activeInc = incidents.find(i => i.id === 'INC-2026-9902');
  if(activeInc) {
    activeInc.timerSpeed = 10;
    const subtext = document.getElementById('timer-subtext');
    if(subtext) {
      subtext.innerHTML = `<span class="text-amber-300 font-bold"><i class="fa-solid fa-forward-fast"></i> Simulation Speed 10x Active...</span>`;
    }
  }
}

function forceEscalateTier2() {
  const activeInc = incidents.find(i => i.id === 'INC-2026-9902');
  if(activeInc) {
    activeInc.timerSeconds = 0;
    activeInc.timerActive = false;
    triggerTier2EscalationState(activeInc);
  }
}

function triggerTier2EscalationState(inc) {
  inc.tier = 'TIER 2 ESCALATED';
  inc.tierCode = 2;
  inc.status = 'Tier 2 Escalated';

  playSFX('escalation');

  const card = document.getElementById('cascading-widget-card');
  if(card) {
    card.className = 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-center glass-panel-crimson p-5 rounded-xl border border-burgundy-500 pulse-glow-crimson transition-all duration-300';
  }

  const ackStatus = document.getElementById('tier1-ack-status');
  if(ackStatus) {
    ackStatus.innerText = 'EXPIRED (UNACKNOWLEDGED / REJECTED)';
    ackStatus.className = 'text-burgundy-300 font-bold';
  }

  const badgeStatus = document.getElementById('tier-badge-status');
  if(badgeStatus) {
    badgeStatus.innerText = 'TIER 2 CASCADED';
    badgeStatus.className = 'px-4 py-2 rounded-xl bg-burgundy-900/90 border border-burgundy-500 text-cream-100 font-orbitron font-black text-sm tracking-wider shadow-neon-crimson';
  }

  const banner = document.getElementById('tier2-active-banner');
  if(banner) banner.classList.remove('hidden');

  renderIncidentsTable();
  updateQuickStats();
}

function resetCascadingSimulator() {
  playSFX('click');
  const activeInc = incidents.find(i => i.id === 'INC-2026-9902');
  if(activeInc) {
    activeInc.timerSeconds = 90;
    activeInc.timerSpeed = 1;
    activeInc.timerActive = true;
    activeInc.tier = 'TIER 1 ACTIVE';
    activeInc.tierCode = 1;
    activeInc.status = 'En Route';
  }

  const card = document.getElementById('cascading-widget-card');
  if(card) {
    card.className = 'grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-burgundy-950/70 p-5 rounded-xl border border-burgundy-900 transition-all duration-300';
  }

  const ackStatus = document.getElementById('tier1-ack-status');
  if(ackStatus) {
    ackStatus.innerText = 'PENDING ACKNOWLEDGMENT';
    ackStatus.className = 'text-amber-300 font-semibold animate-pulse';
  }

  const badgeStatus = document.getElementById('tier-badge-status');
  if(badgeStatus) {
    badgeStatus.innerText = 'TIER 1 DISPATCHED';
    badgeStatus.className = 'px-4 py-2 rounded-xl bg-burgundy-950 border border-cream-300/40 text-cream-300 font-orbitron font-black text-sm tracking-wider shadow-neon-cyan';
  }

  const subtext = document.getElementById('timer-subtext');
  if(subtext) {
    subtext.innerHTML = `<i class="fa-solid fa-shield-cat text-cream-300 mr-1"></i> AURA monitoring responder location & ack signal...`;
  }

  const banner = document.getElementById('tier2-active-banner');
  if(banner) banner.classList.add('hidden');

  renderTimerUI(activeInc);
  renderIncidentsTable();
  updateQuickStats();
}

/* ==========================================================================
   9. VOLUNTEER COORDINATOR MODAL & DISPATCH LOGIC
   ========================================================================== */
function openVolunteerModal() {
  playSFX('click');
  renderVolunteerRosterList();
  const modal = document.getElementById('volunteer-modal');
  if(modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function closeVolunteerModal() {
  playSFX('click');
  const modal = document.getElementById('volunteer-modal');
  if(modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function renderVolunteerRosterList() {
  const container = document.getElementById('volunteer-roster-list');
  if(!container) return;
  container.innerHTML = '';

  nssVolunteersList.forEach((vol, idx) => {
    const item = document.createElement('div');
    item.className = `p-3.5 rounded-xl border transition-all flex items-center justify-between gap-4 ${vol.selected ? 'bg-amber-950/40 border-amber-500/60' : 'bg-burgundy-950/80 border-burgundy-900'}`;
    
    item.innerHTML = `
      <div class="flex items-center gap-3">
        <input type="checkbox" ${vol.selected ? 'checked' : ''} onchange="toggleVolunteerSelection(${idx})" class="w-4 h-4 accent-amber-400 rounded cursor-pointer">
        <div>
          <div class="flex items-center gap-2">
            <span class="font-bold text-cream-100 text-xs">${vol.name}</span>
            <span class="px-2 py-0.5 rounded text-[10px] font-orbitron bg-amber-500/20 text-amber-300 border border-amber-500/40">${vol.role}</span>
            <span class="text-[10px] text-cream-400 font-mono">${vol.dist}</span>
          </div>
          <p class="text-[11px] text-cream-400 mt-0.5">${vol.dept} • <span class="text-cream-300">${vol.skill}</span></p>
        </div>
      </div>
      <span class="px-2.5 py-1 rounded-full text-[10px] font-mono bg-emerald-950 text-emerald-400 border border-emerald-500/40">
        <i class="fa-solid fa-circle text-[6px] mr-1"></i> READY
      </span>
    `;
    container.appendChild(item);
  });
}

function toggleVolunteerSelection(idx) {
  nssVolunteersList[idx].selected = !nssVolunteersList[idx].selected;
  renderVolunteerRosterList();
}

function deploySelectedVolunteerSquad() {
  const selected = nssVolunteersList.filter(v => v.selected);
  if(selected.length === 0) {
    alert('Please select at least one volunteer to deploy.');
    return;
  }

  playSFX('success');

  const activeInc = incidents.find(i => i.id === 'INC-2026-9902');
  if(activeInc) {
    activeInc.nssAssigned = `NSS Squad (${selected.length} Volunteers Deployed)`;
  }

  alert(`✅ SQUAD DEPLOYED SUCCESSFULLY!\n\n${selected.length} NSS Student Volunteers dispatched to Metro Central Station - Gate 4. Live GPS mesh tracking enabled.`);
  closeVolunteerModal();
  renderIncidentsTable();
  updateQuickStats();
}

/* ==========================================================================
   10. ADMIN COMMAND TABLE & STATS LOGIC
   ========================================================================== */
function renderIncidentsTable() {
  const tbody = document.getElementById('incidents-table-body');
  if(!tbody) return;
  tbody.innerHTML = '';

  let filtered = incidents;
  if(currentTableFilter === 'critical') filtered = incidents.filter(i => i.severity === 'CRITICAL');
  else if(currentTableFilter === 'tier2') filtered = incidents.filter(i => i.tierCode === 2);
  else if(currentTableFilter === 'resolved') filtered = incidents.filter(i => i.status === 'Resolved');

  filtered.forEach(inc => {
    const tr = document.createElement('tr');
    tr.className = 'hover:bg-burgundy-900/60 transition-colors cursor-pointer';
    tr.onclick = () => selectIncident(inc.id);

    let sevBadge = '<span class="px-2 py-0.5 rounded text-[10px] font-orbitron font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">HIGH</span>';
    if(inc.severity === 'CRITICAL') {
      sevBadge = '<span class="px-2 py-0.5 rounded text-[10px] font-orbitron font-bold bg-burgundy-900/80 text-cream-200 border border-burgundy-500/60 animate-pulse">CRITICAL</span>';
    } else if(inc.severity === 'MEDIUM') {
      sevBadge = '<span class="px-2 py-0.5 rounded text-[10px] font-orbitron bg-burgundy-950 text-cream-300 border border-cream-300/40">MEDIUM</span>';
    }

    let tierBadge = '<span class="px-2 py-0.5 rounded text-[10px] font-orbitron bg-burgundy-950 text-cream-300 border border-cream-300/40">TIER 1 ACTIVE</span>';
    if(inc.tierCode === 2) {
      tierBadge = '<span class="px-2 py-0.5 rounded text-[10px] font-orbitron bg-burgundy-900 text-cream-100 border border-burgundy-500 font-bold">TIER 2 CASCADED</span>';
    } else if(inc.status === 'Resolved') {
      tierBadge = '<span class="px-2 py-0.5 rounded text-[10px] font-orbitron bg-emerald-950 text-emerald-400 border border-emerald-500/40">RESOLVED</span>';
    }

    tr.innerHTML = `
      <td class="p-3.5 font-bold text-cream-300">${inc.id}</td>
      <td class="p-3.5">
        <div class="font-sans font-semibold text-cream-200 text-xs">${inc.title}</div>
        <div class="text-[11px] text-cream-500 font-mono">${inc.location}</div>
      </td>
      <td class="p-3.5">${sevBadge}</td>
      <td class="p-3.5">${tierBadge}</td>
      <td class="p-3.5 text-xs text-cream-300">${inc.assigned} ${inc.nssAssigned ? `<br/><span class="text-amber-300 text-[10px]">+ ${inc.nssAssigned}</span>` : ''}</td>
      <td class="p-3.5 font-bold text-cream-200">${inc.eta}</td>
      <td class="p-3.5 text-right">
        <button onclick="event.stopPropagation(); selectIncident('${inc.id}')" class="px-2.5 py-1 rounded bg-burgundy-900 border border-cream-300/30 hover:border-cream-300 text-cream-300 text-[11px]">
          Focus 3D
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  const countAll = document.getElementById('count-all');
  const countCrit = document.getElementById('count-critical');
  const countT2 = document.getElementById('count-tier2');
  const countRes = document.getElementById('count-resolved');

  if(countAll) countAll.innerText = incidents.length;
  if(countCrit) countCrit.innerText = incidents.filter(i => i.severity === 'CRITICAL').length;
  if(countT2) countT2.innerText = incidents.filter(i => i.tierCode === 2).length;
  if(countRes) countRes.innerText = incidents.filter(i => i.status === 'Resolved').length;
}

function filterIncidentsTable(type) {
  currentTableFilter = type;
  playSFX('click');
  
  ['all', 'critical', 'tier2', 'resolved'].forEach(t => {
    const btn = document.getElementById(`filter-${t}`);
    if(btn) {
      if(t === type) {
        btn.className = 'px-3 py-1.5 rounded-lg bg-burgundy-900 text-cream-200 border border-cream-300/40';
      } else {
        btn.className = 'px-3 py-1.5 rounded-lg text-cream-400 hover:text-cream-200';
      }
    }
  });

  renderIncidentsTable();
}

function updateQuickStats() {
  const activeStat = document.getElementById('stat-active-incidents');
  const dispStat = document.getElementById('stat-dispatched-units');

  if(activeStat) activeStat.innerText = incidents.filter(i => i.status !== 'Resolved').length;
  if(dispStat) dispStat.innerText = 12 + incidents.filter(i => i.tierCode === 2).length * 2;
}

function exportAuditLogJSON() {
  playSFX('success');
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(incidents, null, 2));
  const downloadAnchor = document.createElement('a');
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", `AURA_Incident_Audit_Log_${Date.now()}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

/* System Architecture Modal Handlers */
function openArchitectureModal() {
  playSFX('click');
  const modal = document.getElementById('architecture-modal');
  if(modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function closeArchitectureModal() {
  playSFX('click');
  const modal = document.getElementById('architecture-modal');
  if(modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

/* Live Telemetry Clock Generator */
function startLiveTelemetryClock() {
  setInterval(() => {
    const now = new Date();
    const clockStr = now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
    const clockElem = document.getElementById('live-clock');
    if(clockElem) clockElem.innerText = clockStr;

    const lat = Math.floor(11 + Math.random() * 6);
    const latElem = document.getElementById('telemetry-latency');
    if(latElem) latElem.innerText = `${lat} ms`;
  }, 1000);
}

/* ==========================================================================
   GLOBAL WINDOW EXPOSURE FOR INLINE HTML EVENT HANDLERS
   ========================================================================== */
window.selectRole = selectRole;
window.openLoginGateway = openLoginGateway;
window.toggleAudioSFX = toggleAudioSFX;
window.playSFX = playSFX;
window.reset3DCamera = reset3DCamera;
window.topView3DCamera = topView3DCamera;
window.toggleRadarGrid() = toggleRadarGrid;
window.selectIncident = selectIncident;
window.centerOnIncidentInDrawer = centerOnIncidentInDrawer;
window.triggerManualEscalateFromDrawer = triggerManualEscalateFromDrawer;
window.triggerPresetAlert = triggerPresetAlert;
window.runCustomAiTriage = runCustomAiTriage;
window.speedUpTimer = speedUpTimer;
window.forceEscalateTier2 = forceEscalateTier2;
window.resetCascadingSimulator = resetCascadingSimulator;
window.openVolunteerModal = openVolunteerModal;
window.closeVolunteerModal = closeVolunteerModal;
window.toggleVolunteerSelection = toggleVolunteerSelection;
window.deploySelectedVolunteerSquad = deploySelectedVolunteerSquad;
window.filterIncidentsTable = filterIncidentsTable;
window.exportAuditLogJSON = exportAuditLogJSON;
window.openArchitectureModal = openArchitectureModal;
window.closeArchitectureModal = closeArchitectureModal;
window.ambulanceAcceptDispatch = ambulanceAcceptDispatch;
window.ambulanceRejectDispatch = ambulanceRejectDispatch;

/* ==========================================================================
   11. INITIALIZATION ON PAGE LOAD
   ========================================================================== */
window.addEventListener('DOMContentLoaded', () => {
  init3DMap();
  startCascadingTimer();
  renderIncidentsTable();
  startLiveTelemetryClock();
  selectIncident('INC-2026-9902');

  document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      card.style.transform = `perspective(1000px) rotateX(${-y / 18}deg) rotateY(${x / 18}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });
  });
});
