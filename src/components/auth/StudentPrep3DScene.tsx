import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export type SceneMode = 'reel' | 'boards' | 'jee_neet' | 'btech';

interface StudentPrep3DSceneProps {
  mode: SceneMode;
  isPlaying: boolean;
  theme?: 'dark' | 'light';
  onAutoSceneChange?: (sceneName: string) => void;
}

function makeFormulaCardTexture(
  badge: string,
  accent: string,
  lines: string[]
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  // Dark translucent glass panel
  ctx.fillStyle = 'rgba(7, 14, 28, 0.88)';
  ctx.beginPath();
  ctx.roundRect(8, 8, 496, 304, 28);
  ctx.fill();

  // Glowing border
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.stroke();

  // Subtle top glow bar
  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0, accent);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.globalAlpha = 0.22;
  ctx.fillRect(10, 10, 492, 64);
  ctx.globalAlpha = 1;

  // Badge dot & title
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.arc(46, 44, 8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = accent;
  ctx.font = 'bold 26px system-ui, -apple-system, sans-serif';
  ctx.fillText(badge, 68, 53);

  // Content formula lines
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '600 28px "JetBrains Mono", ui-monospace, monospace';
  lines.forEach((line, idx) => {
    ctx.fillStyle = idx === 0 ? '#ffffff' : '#cbd5e1';
    ctx.fillText(line, 40, 128 + idx * 54);
  });

  // Mini bottom progress bar
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.roundRect(40, 272, 432, 10, 5);
  ctx.fill();
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.roundRect(40, 272, 320, 10, 5);
  ctx.fill();

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function makeLaptopScreenTexture(): {
  texture: THREE.CanvasTexture;
  redraw: (t: number) => void;
} {
  const canvas = document.createElement('canvas');
  canvas.width = 640;
  canvas.height = 400;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;

  const codeLines = [
    'def find_optimal_path(student):',
    '    track = student.class_level',
    '    skills = analyze_gaps(track)',
    '    roadmap = build_dag(skills)',
    '    return launch_dashboard(roadmap)',
    '',
    '// JEE • NEET • 10th • B.Tech AI',
    'score = verify_assessment(answers)',
  ];

  const redraw = (t: number) => {
    ctx.fillStyle = '#060c18';
    ctx.fillRect(0, 0, 640, 400);

    // Header bar
    ctx.fillStyle = '#0d1a30';
    ctx.fillRect(0, 0, 640, 42);
    ['#f43f5e', '#f59e0b', '#10b981'].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(24 + i * 22, 21, 6, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = '#67e8f9';
    ctx.font = 'bold 16px monospace';
    ctx.fillText('nexora_studio.py  •  LIVE LEARNING ENGINE', 100, 26);

    // Code lines with animated typing highlight
    const activeLine = Math.floor(t * 1.4) % codeLines.length;
    ctx.font = '500 18px "JetBrains Mono", monospace';
    codeLines.forEach((line, i) => {
      const y = 84 + i * 32;
      if (i === activeLine) {
        ctx.fillStyle = 'rgba(34, 211, 238, 0.14)';
        ctx.fillRect(16, y - 20, 400, 28);
      }
      ctx.fillStyle = line.startsWith('//')
        ? '#64748b'
        : line.startsWith('def ') || line.startsWith('    return')
        ? '#38bdf8'
        : '#e2e8f0';
      ctx.fillText(line, 26, y);
    });

    // Right-side animated analytics bars
    ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
    ctx.beginPath();
    ctx.roundRect(434, 62, 186, 300, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(34,211,238,0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#22d3ee';
    ctx.font = 'bold 14px system-ui, sans-serif';
    ctx.fillText('MASTERY VELOCITY', 452, 92);

    const barColors = ['#22d3ee', '#34d399', '#818cf8', '#fbbf24', '#38bdf8'];
    for (let i = 0; i < 5; i++) {
      const h = 48 + Math.sin(t * 1.8 + i * 1.1) * 32 + 40;
      const x = 456 + i * 30;
      const y = 308 - h;
      ctx.fillStyle = barColors[i];
      ctx.beginPath();
      ctx.roundRect(x, y, 18, h, 5);
      ctx.fill();
    }

    ctx.fillStyle = '#94a3b8';
    ctx.font = '12px monospace';
    ctx.fillText('10th  JEE  NEET  BTech', 446, 336);

    texture.needsUpdate = true;
  };

  redraw(0);
  return { texture, redraw };
}

export const StudentPrep3DScene: React.FC<StudentPrep3DSceneProps> = ({
  mode,
  isPlaying,
  theme = 'dark',
  onAutoSceneChange,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const modeRef = useRef<SceneMode>(mode);
  const playRef = useRef<boolean>(isPlaying);
  const themeRef = useRef<'dark' | 'light'>(theme);
  const autoCbRef = useRef(onAutoSceneChange);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    playRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    autoCbRef.current = onAutoSceneChange;
  }, [onAutoSceneChange]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return; // gracefully fallback to background image if WebGL unavailable
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const fog = new THREE.FogExp2(themeRef.current === 'light' ? 0xeef6ff : 0x030712, 0.028);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(-1.2, 2.2, 12.2);

    // Studio Cinematic Lighting
    const ambient = new THREE.AmbientLight(0x88b4ff, themeRef.current === 'light' ? 1.1 : 0.55);
    scene.add(ambient);
    const keyLight = new THREE.PointLight(0x22d3ee, 42, 40);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const fillLight = new THREE.PointLight(0x6366f1, 30, 35);
    fillLight.position.set(-4, 2, 6);
    scene.add(fillLight);

    const warmLight = new THREE.PointLight(0xf59e0b, 20, 26);
    warmLight.position.set(8, -2, 3);
    scene.add(warmLight);

    // Master hero cluster positioned on the RIGHT side so login card stays ultra-clear
    const world = new THREE.Group();
    world.position.set(width >= 1024 ? 3.2 : 0.4, 0.2, 0);
    scene.add(world);

    // 1. Subtle Holographic Grid Floor
    const grid = new THREE.GridHelper(34, 34, 0x0ea5e9, 0x0f2544);
    grid.position.y = -4.2;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.24;
    scene.add(grid);

    // 2. Hero Levitating 3D Graduation Cap + Orbital Energy Rings
    const capHub = new THREE.Group();
    capHub.position.set(0.1, 1.35, 0.3);
    world.add(capHub);

    const capBoard = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 0.12, 2.5),
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        emissive: 0x082f49,
        emissiveIntensity: 0.9,
        metalness: 0.85,
        roughness: 0.18,
      })
    );
    capBoard.rotation.y = Math.PI / 4;
    capBoard.position.y = 0.4;
    capHub.add(capBoard);

    const capEdge = new THREE.LineSegments(
      new THREE.EdgesGeometry(capBoard.geometry),
      new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.95 })
    );
    capBoard.add(capEdge);

    const capCrown = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.92, 0.72, 24),
      new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        emissive: 0x0c4a6e,
        emissiveIntensity: 0.75,
        metalness: 0.75,
        roughness: 0.25,
      })
    );
    capCrown.position.y = -0.02;
    capHub.add(capCrown);

    // Gold tassel cord + tip
    const tasselCord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 1.0, 8),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.8 })
    );
    tasselCord.position.set(1.15, -0.05, 0.0);
    tasselCord.rotation.z = 0.18;
    capHub.add(tasselCord);

    const tasselTip = new THREE.Mesh(
      new THREE.ConeGeometry(0.11, 0.34, 12),
      new THREE.MeshStandardMaterial({ color: 0xfcd34d, emissive: 0xf59e0b, emissiveIntensity: 1.0 })
    );
    tasselTip.position.set(1.24, -0.58, 0.0);
    capHub.add(tasselTip);

    // Glowing orbital rings
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.028, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.72 })
    );
    ring1.rotation.x = Math.PI / 2.6;
    capHub.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.95, 0.02, 16, 100),
      new THREE.MeshBasicMaterial({ color: 0x818cf8, transparent: true, opacity: 0.48 })
    );
    ring2.rotation.x = -Math.PI / 3.2;
    ring2.rotation.y = Math.PI / 5;
    capHub.add(ring2);

    // 3. 3D Sleek Laptop / Holographic Code Studio (B.Tech Zone)
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(1.8, -1.65, 1.55);
    laptopGroup.rotation.y = -0.35;
    world.add(laptopGroup);

    const laptopBase = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 0.12, 2.05),
      new THREE.MeshStandardMaterial({
        color: 0x111827,
        metalness: 0.85,
        roughness: 0.2,
      })
    );
    laptopGroup.add(laptopBase);

    const laptopScreenObj = makeLaptopScreenTexture();
    const screenFrame = new THREE.Mesh(
      new THREE.BoxGeometry(3.2, 2.05, 0.1),
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        emissive: 0x082f49,
        emissiveIntensity: 0.4,
        metalness: 0.9,
        roughness: 0.15,
      })
    );
    screenFrame.position.set(0, 1.0, -0.95);
    screenFrame.rotation.x = -0.18;
    laptopGroup.add(screenFrame);

    const screenDisplay = new THREE.Mesh(
      new THREE.PlaneGeometry(2.98, 1.84),
      new THREE.MeshBasicMaterial({ map: laptopScreenObj.texture })
    );
    screenDisplay.position.z = 0.056;
    screenFrame.add(screenDisplay);

    // 4. 3D Spinning DNA Double Helix (NEET / Biology Zone)
    const dnaGroup = new THREE.Group();
    dnaGroup.position.set(-2.4, -0.4, 0.65);
    dnaGroup.rotation.z = 0.22;
    world.add(dnaGroup);

    const dnaMatA = new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x059669,
      emissiveIntensity: 1.1,
    });
    const dnaMatB = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x0284c7,
      emissiveIntensity: 1.1,
    });
    const rungMat = new THREE.MeshBasicMaterial({
      color: 0x6ee7b7,
      transparent: true,
      opacity: 0.55,
    });

    for (let i = 0; i < 16; i++) {
      const y = (i - 7.5) * 0.34;
      const angle = i * 0.52;
      const radius = 0.68;

      const s1 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), dnaMatA);
      s1.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      dnaGroup.add(s1);

      const s2 = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), dnaMatB);
      s2.position.set(Math.cos(angle + Math.PI) * radius, y, Math.sin(angle + Math.PI) * radius);
      dnaGroup.add(s2);

      const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, radius * 2, 8), rungMat);
      rung.position.set(0, y, 0);
      rung.rotation.z = Math.PI / 2;
      rung.rotation.y = -angle;
      dnaGroup.add(rung);
    }

    // 5. 3D Bohr Atom Model (JEE / Physics / Chemistry Zone)
    const atomGroup = new THREE.Group();
    atomGroup.position.set(3.4, 2.0, -1.6);
    world.add(atomGroup);

    const nucleus = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.32, 1),
      new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        emissive: 0xf59e0b,
        emissiveIntensity: 1.4,
      })
    );
    atomGroup.add(nucleus);

    const electrons: { mesh: THREE.Mesh; ring: THREE.Group; speed: number; offset: number }[] = [];
    const orbitConfigs = [
      { rx: 1.15, ry: 0.4, rz: 0.1, color: 0x38bdf8, speed: 2.1, offset: 0 },
      { rx: 0.35, ry: 1.2, rz: 0.6, color: 0xfbbf24, speed: 1.7, offset: 2.1 },
      { rx: -0.9, ry: 0.6, rz: 1.0, color: 0xa78bfa, speed: 2.5, offset: 4.2 },
    ];
    orbitConfigs.forEach((cfg) => {
      const orbit = new THREE.Group();
      orbit.rotation.set(cfg.rx, cfg.ry, cfg.rz);
      const torus = new THREE.Mesh(
        new THREE.TorusGeometry(1.15, 0.018, 12, 72),
        new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.65 })
      );
      orbit.add(torus);
      const el = new THREE.Mesh(
        new THREE.SphereGeometry(0.095, 14, 14),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      orbit.add(el);
      atomGroup.add(orbit);
      electrons.push({ mesh: el, ring: orbit, speed: cfg.speed, offset: cfg.offset });
    });

    // 6. Floating High-Res Formula Hologram Cards (10th, JEE, NEET, B.Tech)
    const cardsData = [
      {
        pos: [-3.1, 2.3, -1.2],
        rot: [0.06, 0.32, 0.04],
        tex: makeFormulaCardTexture('CLASS 10 • BOARDS', '#34d399', [
          'sin²θ + cos²θ = 1',
          'V = I × R  (Ohm’s Law)',
          'x = (−b ± √D) / 2a',
        ]),
      },
      {
        pos: [2.75, 0.35, -2.5],
        rot: [0.04, -0.35, -0.02],
        tex: makeFormulaCardTexture('INTER • JEE MAINS / ADV', '#22d3ee', [
          'lim sin(x)/x = 1',
          '∫ f(x)dx = F(b) − F(a)',
          'R = u² sin(2θ) / g',
        ]),
      },
      {
        pos: [-2.15, -2.4, -0.4],
        rot: [-0.08, 0.28, -0.02],
        tex: makeFormulaCardTexture('INTER • NEET UG', '#a78bfa', [
          'DNA: A = T  |  G ≡ C',
          'ATP • Calvin Cycle',
          'pH = −log₁₀[H⁺]',
        ]),
      },
      {
        pos: [3.6, -1.0, -0.3],
        rot: [0.05, -0.48, 0.02],
        tex: makeFormulaCardTexture('B.TECH • PLACEMENTS', '#fbbf24', [
          'Binary Search: O(log n)',
          'Transformer Attention',
          'CI/CD • Cloud • VLSI',
        ]),
      },
    ];

    const floatingCards: { mesh: THREE.Mesh; baseY: number; phase: number }[] = [];
    cardsData.forEach((cd, idx) => {
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(2.55, 1.6),
        new THREE.MeshBasicMaterial({
          map: cd.tex,
          transparent: true,
          opacity: 0.92,
          side: THREE.DoubleSide,
        })
      );
      mesh.position.set(cd.pos[0], cd.pos[1], cd.pos[2]);
      mesh.rotation.set(cd.rot[0], cd.rot[1], cd.rot[2]);
      world.add(mesh);
      floatingCards.push({ mesh, baseY: cd.pos[1], phase: idx * 1.45 });
    });

    // 7. Volumetric Floating Starfield / Knowledge Dust Particles
    const starCount = 520;
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);
    const palette = [
      new THREE.Color('#22d3ee'),
      new THREE.Color('#60a5fa'),
      new THREE.Color('#a78bfa'),
      new THREE.Color('#34d399'),
    ];
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (Math.random() - 0.5) * 34;
      starPositions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      starPositions[i * 3 + 2] = (Math.random() - 0.5) * 26 - 4;
      const col = palette[i % palette.length];
      starColors[i * 3] = col.r;
      starColors[i * 3 + 1] = col.g;
      starColors[i * 3 + 2] = col.b;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starColors, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({
        size: 0.085,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(stars);

    // Pointer Parallax
    let targetMouseX = 0;
    let targetMouseY = 0;
    const onPointerMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onPointerMove);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      world.position.x = w >= 1024 ? 3.2 : 0.4;
    };
    window.addEventListener('resize', onResize);

    // Animation Loop (60fps cinematic reel)
    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();
    let lastRedraw = 0;
    let lastReportedScene = '';

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (playRef.current) {
        elapsed += dt;
      }

      // Live adapt 3D fog & ambient light when theme switches between Light and Dark
      const targetFog = themeRef.current === 'light' ? 0xe8f3ff : 0x030712;
      if (fog.color.getHex() !== targetFog) {
        fog.color.setHex(targetFog);
        ambient.intensity = themeRef.current === 'light' ? 1.15 : 0.55;
        (grid.material as THREE.Material).opacity = themeRef.current === 'light' ? 0.35 : 0.24;
      }

      // Redraw animated laptop code screen ~10fps for ultra low CPU
      if (now - lastRedraw > 110) {
        laptopScreenObj.redraw(elapsed);
        lastRedraw = now;
      }

      // Determine camera shot from mode (or auto-reel cycling every 8s)
      let activeShot: 'boards' | 'jee_neet' | 'btech' = 'btech';
      if (modeRef.current === 'reel') {
        const cycle = Math.floor(elapsed / 8) % 3;
        activeShot = cycle === 0 ? 'btech' : cycle === 1 ? 'jee_neet' : 'boards';
      } else {
        activeShot = modeRef.current;
      }

      const shotLabels: Record<'boards' | 'jee_neet' | 'btech', string> = {
        boards: 'Class 10 Board Prep • Formulas & NCERT',
        jee_neet: 'Inter • JEE Mains, Adv & NEET Science Lab',
        btech: 'B.Tech • Coding, AI/ML & Career Studio',
      };
      if (shotLabels[activeShot] !== lastReportedScene) {
        lastReportedScene = shotLabels[activeShot];
        autoCbRef.current?.(shotLabels[activeShot]);
      }

      // Smooth cinematic camera glide
      const desiredCam =
        activeShot === 'boards'
          ? new THREE.Vector3(-2.4 + Math.sin(elapsed * 0.25) * 0.8, 2.55, 11.4)
          : activeShot === 'jee_neet'
          ? new THREE.Vector3(0.4 + Math.cos(elapsed * 0.22) * 1.1, 1.9, 11.8)
          : new THREE.Vector3(-1.1 + Math.sin(elapsed * 0.2) * 0.9, 1.35, 11.6);

      desiredCam.x += targetMouseX * 0.55;
      desiredCam.y -= targetMouseY * 0.38;
      camera.position.lerp(desiredCam, 0.03);

      const lookAtTarget =
        activeShot === 'boards'
          ? new THREE.Vector3(0.8, 0.8, -0.5)
          : activeShot === 'jee_neet'
          ? new THREE.Vector3(2.4, 0.6, -0.5)
          : new THREE.Vector3(2.1, -0.2, 0.3);
      camera.lookAt(lookAtTarget);

      // Animate Hero Cap & Rings
      capHub.position.y = 1.35 + Math.sin(elapsed * 1.2) * 0.18;
      capHub.rotation.y = elapsed * 0.35;
      ring1.rotation.z = elapsed * 0.55;
      ring2.rotation.z = -elapsed * 0.4;

      // Animate Laptop float
      laptopGroup.position.y = -1.65 + Math.sin(elapsed * 1.0 + 0.8) * 0.14;
      laptopGroup.rotation.y = -0.38 + Math.sin(elapsed * 0.5) * 0.12;

      // Animate DNA Helix spin
      dnaGroup.rotation.y = elapsed * 0.7;
      dnaGroup.position.y = -0.4 + Math.cos(elapsed * 0.9) * 0.15;

      // Animate Atom & Electrons
      atomGroup.rotation.y = elapsed * 0.3;
      electrons.forEach((el) => {
        const a = elapsed * el.speed + el.offset;
        el.mesh.position.set(Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0);
      });

      // Float formula cards gently
      floatingCards.forEach((fc) => {
        fc.mesh.position.y = fc.baseY + Math.sin(elapsed * 0.95 + fc.phase) * 0.16;
      });

      // Drift particles gently
      stars.rotation.y = elapsed * 0.03;
      stars.rotation.x = Math.sin(elapsed * 0.04) * 0.04;

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full" />;
};
