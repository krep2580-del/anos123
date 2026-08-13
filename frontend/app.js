/* ==========================================================================
   KPTC ELECTRONICS - APPLICATION LOGIC, 3D ENGINES & SYNTHESIZED AUDIO FX
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ------------------------------------------------------------------------
  // 1. ADVANCED WEB AUDIO API SYNTHESIZER ENGINE
  // ------------------------------------------------------------------------
  let soundEnabled = true;
  let audioCtx = null;

  function initAudio() {
    if (!audioCtx && typeof (window.AudioContext || window.webkitAudioContext) !== 'undefined') {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioContextClass();
    }
  }

  // --- Sound 1: Subtle High-Tech Hover Tick ---
  function playHoverSound() {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      const now = audioCtx.currentTime;
      osc.frequency.setValueAtTime(1000, now);
      osc.frequency.exponentialRampToValueAtTime(1600, now + 0.03);

      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.03);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.03);
    } catch (e) {
      console.warn('Audio FX:', e);
    }
  }

  // --- Sound 2: Futuristic Cyber Click ---
  function playClickSound() {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;

      // Primary tone
      const osc1 = audioCtx.createOscillator();
      const gain1 = audioCtx.createGain();
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(900, now);
      osc1.frequency.exponentialRampToValueAtTime(350, now + 0.07);

      gain1.gain.setValueAtTime(0.18, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.07);

      osc1.connect(gain1);
      gain1.connect(audioCtx.destination);
      osc1.start(now);
      osc1.stop(now + 0.07);

      // Sub-ping harmonic
      const osc2 = audioCtx.createOscillator();
      const gain2 = audioCtx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(1400, now);
      osc2.frequency.exponentialRampToValueAtTime(600, now + 0.05);

      gain2.gain.setValueAtTime(0.1, now);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

      osc2.connect(gain2);
      gain2.connect(audioCtx.destination);
      osc2.start(now);
      osc2.stop(now + 0.05);
    } catch (e) {
      console.warn('Audio FX:', e);
    }
  }

  // --- Sound 3: Tab / Option Switch Blip ---
  function playTabSound() {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(700, now);
      osc.frequency.setValueAtTime(1050, now + 0.04);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.08);
    } catch (e) {
      console.warn('Audio FX:', e);
    }
  }

  // --- Sound 4: Sci-Fi Triumph Chord (Success / Quiz Complete / Form Send) ---
  function playSuccessSound() {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      const now = audioCtx.currentTime;

      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);

        gain.gain.setValueAtTime(0.14, now + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.2);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now + idx * 0.06);
        osc.stop(now + idx * 0.06 + 0.2);
      });
    } catch (e) {
      console.warn('Audio FX:', e);
    }
  }

  // --- Sound 5: Sci-Fi Laser Sweep (Oscilloscope Knob / 3D Chip Rotate) ---
  function playLaserPulse() {
    if (!soundEnabled) return;
    try {
      initAudio();
      if (!audioCtx) return;
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(250, now + 0.12);

      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 0.12);
    } catch (e) {
      console.warn('Audio FX:', e);
    }
  }

  // Audio Toggle Button Event & Toast Notification
  const audioToggleBtn = document.getElementById('audioToggleBtn');
  const audioIcon = document.getElementById('audioIcon');

  function showAudioToast(msg, iconClass) {
    let toast = document.getElementById('audioToastNotification');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'audioToastNotification';
      toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: rgba(15, 23, 42, 0.9);
        border: 1px solid var(--primary);
        color: #fff;
        padding: 12px 20px;
        border-radius: 30px;
        font-family: var(--font-heading);
        font-size: 0.9rem;
        box-shadow: 0 10px 30px rgba(0,0,0,0.5), 0 0 20px var(--shadow-glow);
        z-index: 10000;
        backdrop-filter: blur(12px);
        display: flex;
        align-items: center;
        gap: 10px;
        transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        transform: translateY(20px);
        opacity: 0;
      `;
      document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="${iconClass}" style="color: var(--primary);"></i> ${msg}`;
    toast.style.transform = 'translateY(0)';
    toast.style.opacity = '1';

    setTimeout(() => {
      toast.style.transform = 'translateY(20px)';
      toast.style.opacity = '0';
    }, 2500);
  }

  audioToggleBtn?.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    if (audioIcon) audioIcon.className = soundEnabled ? 'fas fa-volume-up' : 'fas fa-volume-mute';
    if (soundEnabled) {
      playSuccessSound();
      showAudioToast('ระบบเสียงเอฟเฟกต์: เปิด (Audio FX Active)', 'fas fa-volume-up');
    } else {
      showAudioToast('ระบบเสียงเอฟเฟกต์: ปิด (Audio FX Muted)', 'fas fa-volume-mute');
    }
  });

  // Attach hover & click sound handlers dynamically
  function bindInteractiveSounds() {
    document.querySelectorAll('button, a, .theme-option, .filter-btn, .quiz-btn, .project-card-item, .highlight-card, .advisor-card-box').forEach((elem) => {
      if (elem.dataset.audioBound) return;
      elem.dataset.audioBound = 'true';

      elem.addEventListener('mouseenter', () => {
        playHoverSound();
      });

      elem.addEventListener('click', (e) => {
        if (elem.classList.contains('filter-btn') || elem.classList.contains('theme-option') || elem.classList.contains('wave-option-btn')) {
          playTabSound();
        } else {
          playClickSound();
        }
        createVisualRipple(e, elem);
      });
    });
  }

  // Visual Ripple Effect on Click
  function createVisualRipple(e, target) {
    if (!e.clientX || !e.clientY) return;
    const circle = document.createElement('span');
    circle.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255, 183, 3, 0.4);
      transform: scale(0);
      animation: rippleAnim 0.5s linear;
      pointer-events: none;
      z-index: 9999;
    `;
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    circle.style.width = circle.style.height = `${size}px`;
    circle.style.left = `${e.clientX - rect.left - size / 2}px`;
    circle.style.top = `${e.clientY - rect.top - size / 2}px`;

    if (getComputedStyle(target).position === 'static') {
      target.style.position = 'relative';
    }
    target.appendChild(circle);
    setTimeout(() => circle.remove(), 500);
  }

  bindInteractiveSounds();

  // ------------------------------------------------------------------------
  // 2. THEME ENGINE SWITCHER
  // ------------------------------------------------------------------------
  const themePickerBtn = document.getElementById('themePickerBtn');
  const themeMenu = document.getElementById('themeMenu');
  const themeOptions = document.querySelectorAll('.theme-option');
  const currentThemeLabel = document.getElementById('currentThemeLabel');

  const themeLabels = {
    gold: 'Solar Gold',
    cyber: 'Cyber Neon',
    emerald: 'Emerald Matrix',
    blue: 'Deep Laser',
    crimson: 'Crimson Flame'
  };

  const savedTheme = localStorage.getItem('kptc_theme') || 'gold';
  setTheme(savedTheme);

  themePickerBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    themeMenu?.classList.toggle('show');
  });

  document.addEventListener('click', () => {
    themeMenu?.classList.remove('show');
  });

  themeOptions.forEach((opt) => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = opt.getAttribute('data-theme-id');
      setTheme(id);
      themeMenu?.classList.remove('show');
      playTabSound();
    });
  });

  function setTheme(id) {
    if (!id) return;
    document.documentElement.setAttribute('data-theme', id);
    localStorage.setItem('kptc_theme', id);

    themeOptions.forEach((o) => {
      if (o.getAttribute('data-theme-id') === id) o.classList.add('active');
      else o.classList.remove('active');
    });

    if (currentThemeLabel && themeLabels[id]) {
      currentThemeLabel.textContent = themeLabels[id];
    }
  }

  // ------------------------------------------------------------------------
  // 3. THREE.JS 3D BACKGROUND ENGINE (#bg3d)
  // ------------------------------------------------------------------------
  const bgCanvas = document.getElementById('bg3d');
  if (bgCanvas && typeof THREE !== 'undefined') {
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0702, 0.035);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 4, 18);

    const renderer = new THREE.WebGLRenderer({ canvas: bgCanvas, alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    const ambLight = new THREE.AmbientLight(0x1a1205, 2);
    scene.add(ambLight);

    const pLight1 = new THREE.PointLight(0xffb703, 3, 50);
    pLight1.position.set(-10, 10, 10);
    scene.add(pLight1);

    const group = new THREE.Group();
    scene.add(group);

    // Grid Plane
    const gridGeo = new THREE.PlaneGeometry(70, 70, 45, 45);
    const gridMat = new THREE.MeshBasicMaterial({ color: 0xffb703, wireframe: true, transparent: true, opacity: 0.12 });
    const gridMesh = new THREE.Mesh(gridGeo, gridMat);
    gridMesh.rotation.x = -Math.PI / 2.2;
    gridMesh.position.y = -6;
    group.add(gridMesh);

    // Floating 3D Microchips
    const chips = [];
    const chipGeo = new THREE.BoxGeometry(1.6, 0.22, 1.6);
    for (let i = 0; i < 16; i++) {
      const chipMat = new THREE.MeshStandardMaterial({
        color: 0x161007,
        metalness: 0.8,
        roughness: 0.2,
        emissive: 0xffb703,
        emissiveIntensity: 0.4
      });
      const chip = new THREE.Mesh(chipGeo, chipMat);
      chip.position.x = (Math.random() - 0.5) * 36;
      chip.position.y = (Math.random() - 0.5) * 22 - 2;
      chip.position.z = (Math.random() - 0.5) * 28 - 5;
      chip.rotation.x = Math.random() * Math.PI;
      chip.rotation.y = Math.random() * Math.PI;
      chip.userData = { rotX: (Math.random() - 0.5) * 0.008, rotY: (Math.random() - 0.5) * 0.008, initialY: chip.position.y };
      group.add(chip);
      chips.push(chip);
    }

    let mouseX = 0, mouseY = 0, targetX = 0, targetY = 0;
    document.addEventListener('mousemove', (e) => {
      mouseX = (e.clientX - window.innerWidth / 2) * 0.0008;
      mouseY = (e.clientY - window.innerHeight / 2) * 0.0008;
    });

    const clock = new THREE.Clock();
    function renderBg() {
      requestAnimationFrame(renderBg);
      const elapsed = clock.getElapsedTime();
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;
      group.rotation.y = targetX * 1.5 + elapsed * 0.03;
      group.rotation.x = targetY * 1.2;

      chips.forEach((c) => {
        c.rotation.x += c.userData.rotX;
        c.rotation.y += c.userData.rotY;
        c.position.y = c.userData.initialY + Math.sin(elapsed * 2 + c.position.x) * 0.5;
      });

      renderer.render(scene, camera);
    }
    renderBg();
  }

  // ------------------------------------------------------------------------
  // 4. HERO 3D CHIP CANVAS (#heroCanvas3D)
  // ------------------------------------------------------------------------
  const heroCanvas = document.getElementById('heroCanvas3D');
  if (heroCanvas && typeof THREE !== 'undefined') {
    const hScene = new THREE.Scene();
    const hCam = new THREE.PerspectiveCamera(45, heroCanvas.clientWidth / heroCanvas.clientHeight, 0.1, 100);
    hCam.position.z = 4.2;

    const hRenderer = new THREE.WebGLRenderer({ canvas: heroCanvas, alpha: true, antialias: true });
    hRenderer.setSize(heroCanvas.clientWidth, heroCanvas.clientHeight);
    hRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const boxGeo = new THREE.BoxGeometry(1.6, 0.25, 1.6);
    const boxMat = new THREE.MeshStandardMaterial({ color: 0x161007, metalness: 0.9, roughness: 0.1, emissive: 0xffb703, emissiveIntensity: 0.5 });
    const chipMesh = new THREE.Mesh(boxGeo, boxMat);
    hScene.add(chipMesh);

    const ringGeo = new THREE.TorusGeometry(1.5, 0.03, 16, 60);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0xffd700, wireframe: true });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.5;
    hScene.add(ringMesh);

    const light = new THREE.PointLight(0xffb703, 4, 20);
    light.position.set(2, 3, 4);
    hScene.add(light);

    let isRotatingFast = false;
    document.getElementById('rotateChipBtn')?.addEventListener('click', () => {
      isRotatingFast = true;
      playLaserPulse();
      setTimeout(() => { isRotatingFast = false; }, 1500);
    });

    function renderHeroChip() {
      requestAnimationFrame(renderHeroChip);
      const speed = isRotatingFast ? 0.08 : 0.01;
      chipMesh.rotation.y += speed;
      chipMesh.rotation.x += speed * 0.5;
      ringMesh.rotation.z -= speed * 0.8;
      hRenderer.render(hScene, hCam);
    }
    renderHeroChip();
  }

  // ------------------------------------------------------------------------
  // 5. OSCILLOSCOPE SIMULATOR CANVAS (#scopeCanvas)
  // ------------------------------------------------------------------------
  const scopeCanvas = document.getElementById('scopeCanvas');
  let currentWaveType = 'sine';
  let isScopeFrozen = false;
  let freq = 100;
  let amp = 3.3;

  if (scopeCanvas) {
    const ctx = scopeCanvas.getContext('2d');
    function resizeScope() {
      scopeCanvas.width = scopeCanvas.clientWidth;
      scopeCanvas.height = scopeCanvas.clientHeight;
    }
    resizeScope();
    window.addEventListener('resize', resizeScope);

    const freqSlider = document.getElementById('freqSlider');
    const ampSlider = document.getElementById('ampSlider');
    const freqDisplay = document.getElementById('freqValDisplay');
    const ampDisplay = document.getElementById('ampValDisplay');

    freqSlider?.addEventListener('input', (e) => {
      freq = parseFloat(e.target.value);
      if (freqDisplay) freqDisplay.textContent = `${freq} Hz`;
      document.getElementById('readoutFreq').textContent = `Freq: ${freq.toFixed(1)} Hz`;
      if (Math.random() < 0.1) playHoverSound();
    });

    ampSlider?.addEventListener('input', (e) => {
      amp = parseFloat(e.target.value);
      if (ampDisplay) ampDisplay.textContent = `${amp.toFixed(1)} V`;
      document.getElementById('readoutVpp').textContent = `Vpp: ${amp.toFixed(2)}V`;
      if (Math.random() < 0.1) playHoverSound();
    });

    document.querySelectorAll('.wave-option-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.wave-option-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        currentWaveType = btn.getAttribute('data-wave');
        playTabSound();
      });
    });

    document.getElementById('freezeScopeBtn')?.addEventListener('click', function() {
      isScopeFrozen = !isScopeFrozen;
      this.innerHTML = isScopeFrozen ? '<i class="fas fa-play"></i> Resume Wave' : '<i class="fas fa-pause"></i> Freeze Wave';
      playClickSound();
    });

    document.getElementById('resetScopeBtn')?.addEventListener('click', () => {
      freq = 100; amp = 3.3;
      if (freqSlider) freqSlider.value = 100;
      if (ampSlider) ampSlider.value = 3.3;
      if (freqDisplay) freqDisplay.textContent = '100 Hz';
      if (ampDisplay) ampDisplay.textContent = '3.3 V';
      isScopeFrozen = false;
      document.getElementById('freezeScopeBtn').innerHTML = '<i class="fas fa-pause"></i> Freeze Wave';
      playLaserPulse();
    });

    document.getElementById('pulseAlertBtn')?.addEventListener('click', () => {
      playSuccessSound();
    });

    let phase = 0;
    function drawScope() {
      requestAnimationFrame(drawScope);
      if (!isScopeFrozen) phase += freq * 0.0003;

      ctx.clearRect(0, 0, scopeCanvas.width, scopeCanvas.height);
      const w = scopeCanvas.width, h = scopeCanvas.height, centerY = h / 2;

      ctx.beginPath();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = 'var(--primary)';
      ctx.shadowBlur = 10;
      ctx.shadowColor = 'var(--primary)';

      const scaleY = (amp / 12) * (h * 0.38);
      for (let x = 0; x < w; x++) {
        const t = (x / w) * (freq / 20) + phase;
        let y = centerY;
        if (currentWaveType === 'sine') y = centerY - Math.sin(t * Math.PI * 2) * scaleY;
        else if (currentWaveType === 'square') y = centerY - (Math.sin(t * Math.PI * 2) >= 0 ? scaleY : -scaleY);
        else if (currentWaveType === 'triangle') y = centerY - (Math.asin(Math.sin(t * Math.PI * 2)) / (Math.PI / 2)) * scaleY;
        else if (currentWaveType === 'pwm') y = centerY - ((t % 1) < 0.3 ? scaleY : -scaleY);

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    drawScope();
  }

  // ------------------------------------------------------------------------
  // 6. STUDENT COURSE ADVISOR QUIZ WIZARD
  // ------------------------------------------------------------------------
  let quizStep = 1;
  const quizAnswers = {};
  const quizBtns = document.querySelectorAll('.quiz-btn');
  const quizProgress = document.getElementById('quizProgressBar');

  quizBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-key');
      const val = btn.getAttribute('data-val');
      quizAnswers[key] = val;

      if (quizStep < 3) {
        quizStep++;
        updateQuizStep();
        playTabSound();
      } else {
        showQuizResult();
        playSuccessSound();
      }
    });
  });

  function updateQuizStep() {
    document.querySelectorAll('.quiz-step').forEach((s) => s.classList.remove('active'));
    document.querySelector(`.quiz-step[data-step="${quizStep}"]`)?.classList.add('active');
    if (quizProgress) quizProgress.style.width = `${(quizStep / 3) * 100}%`;
  }

  function showQuizResult() {
    document.querySelectorAll('.quiz-step').forEach((s) => s.classList.remove('active'));
    const resBox = document.getElementById('quizResultBox');
    if (!resBox) return;
    resBox.style.display = 'flex';

    const titleEl = document.getElementById('resultTitleText');
    const descEl = document.getElementById('resultDescText');

    if (quizAnswers.edu === 'm3') {
      titleEl.textContent = 'หลักสูตรที่เหมาะสม: ระดับ ปวช. สาขาวิชาอิเล็กทรอนิกส์ (3 ปี)';
      descEl.textContent = 'เหมาะสำหรับการปูพื้นฐานงานช่างอิเล็กทรอนิกส์ วงจรอิเล็กทรอนิกส์เบื้องต้น และไมโครคอนโทรลเลอร์ตั้งแต่วัยเรียน';
    } else if (quizAnswers.edu === 'pvs') {
      titleEl.textContent = 'หลักสูตรที่เหมาะสม: ระดับ ปริญญาตรี เทคโนโลยีบัณฑิต (ทล.บ. 2 ปี)';
      descEl.textContent = 'ต่อยอดวุฒิ ปวส. ก้าวสู่ตำแหน่งวิศวกรระบบอัตโนมัติ ผู้จัดการเทคนิค และผู้เชี่ยวชาญ Industry 4.0';
    } else {
      titleEl.textContent = 'หลักสูตรที่เหมาะสม: ระดับ ปวส. สาขาวิชาเทคโนโลยีอิเล็กทรอนิกส์ (2 ปี)';
      descEl.textContent = 'มุ่งเน้นระบบควบคุม PLC, IoT Cloud, หุ่นยนต์แขนกล และวงจร PCB เพื่อตอบโจทย์ภาคอุตสาหกรรมยุคใหม่';
    }
  }

  document.getElementById('restartQuizBtn')?.addEventListener('click', () => {
    quizStep = 1;
    updateQuizStep();
    const resBox = document.getElementById('quizResultBox');
    if (resBox) resBox.style.display = 'none';
    playClickSound();
  });

  // ------------------------------------------------------------------------
  // 7. CYBER CLI TERMINAL CONSOLE MODAL
  // ------------------------------------------------------------------------
  const termModal = document.getElementById('terminalModal');
  const termInput = document.getElementById('terminalInput');
  const termBody = document.getElementById('terminalBody');

  function openTerminal() {
    termModal?.classList.add('show');
    termInput?.focus();
    playLaserPulse();
  }

  function closeTerminal() {
    termModal?.classList.remove('show');
    playClickSound();
  }

  document.getElementById('openTerminalBtn')?.addEventListener('click', openTerminal);
  document.getElementById('heroCliBtn')?.addEventListener('click', openTerminal);
  document.getElementById('closeTerminalBtn')?.addEventListener('click', closeTerminal);

  termInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const cmd = termInput.value.trim().toLowerCase();
      termInput.value = '';
      appendTermLine(`kptc-elec@system:~$ ${cmd}`, 'user-cmd');
      handleCLICommand(cmd);
      playClickSound();
    } else {
      playHoverSound();
    }
  });

  function appendTermLine(text, type = '') {
    if (!termBody) return;
    const div = document.createElement('div');
    div.className = `log-line ${type}`;
    div.innerHTML = text;
    termBody.appendChild(div);
    termBody.scrollTop = termBody.scrollHeight;
  }

  function handleCLICommand(cmd) {
    switch (cmd) {
      case 'help':
        appendTermLine('คำสั่งที่ใช้งานได้:', 'info');
        appendTermLine('  <span class="gold-text">courses</span>  - ดูหลักสูตรการศึกษาทั้งหมด (ปวช, ปวส, ป.ตรี)');
        appendTermLine('  <span class="gold-text">projects</span> - ดูผลงานนวัตกรรมเด่น');
        appendTermLine('  <span class="gold-text">status</span>   - ดูสถานะระบบแล็บ 3D & Oscilloscope');
        appendTermLine('  <span class="gold-text">theme</span>    - สลับธีมสี (gold, cyber, emerald, blue, crimson)');
        appendTermLine('  <span class="gold-text">clear</span>    - ล้างหน้าจอ CLI');
        appendTermLine('  <span class="gold-text">exit</span>     - ปิดหน้าต่าง CLI Console');
        break;
      case 'courses':
        appendTermLine('1. ปวช. อิเล็กทรอนิกส์ (3 ปี) - รับจบ ม.3');
        appendTermLine('2. ปวส. เทคโนโลยีอิเล็กทรอนิกส์ (2 ปี) - รับจบ ปวช./ม.6');
        appendTermLine('3. ป.ตรี เทคโนโลยีบัณฑิต (2 ปี) - รับจบ ปวส.');
        break;
      case 'projects':
        appendTermLine('• หุ่นยนต์กู้ภัยอัตโนมัติ AI Vision (รางวัลชนะเลิศระดับชาติ)');
        appendTermLine('• ระบบควบคุมฟาร์มอัจฉริยะ ESP32 Cloud');
        appendTermLine('• ชุดทดลองไมโครคอนโทรลเลอร์ SMD');
        break;
      case 'status':
        appendTermLine('<i class="fas fa-check-circle text-success"></i> ALL LAB SYSTEMS OPERATIONAL [100% OK]');
        break;
      case 'clear':
        if (termBody) termBody.innerHTML = '';
        break;
      case 'exit':
        closeTerminal();
        break;
      default:
        appendTermLine(`Unknown command: '${cmd}'. Type <span class="gold-text">help</span> for options.`);
        break;
    }
  }

  // ------------------------------------------------------------------------
  // 8. PROJECT MODAL DETAILS VIEWER
  // ------------------------------------------------------------------------
  const projectModal = document.getElementById('projectModal');
  const projectModalBody = document.getElementById('projectModalBody');

  const projDetailsData = {
    p1: {
      title: 'หุ่นยนต์กู้ภัยอัตโนมัติ AI Vision & Thermal Sensors',
      img: 'assets/robotics_ai_project.jpg',
      desc: 'นวัตกรรมหุ่นยนต์กู้ภัยเพื่อเข้าช่วยผู้ประสบภัยในพื้นที่เสี่ยงภัยพิบัติ ควบคุมผ่านคลื่นสัญญาณวิทยุความถี่สูง 2.4GHz ร่วมกับกล้องความร้อน (Thermal Camera) และอัลกอริทึม YOLO AI ประมวลผลภาพแบบ Real-time บนบอร์ด NVIDIA Jetson Nano',
      specs: ['Processor: NVIDIA Jetson Nano + STM32F4', 'Sensors: FLIR Thermal, LiDAR, Gyro-IMU', 'Motor Drive: Brushless DC 24V PWM', 'Award: รางวัลชนะเลิศการประกวดสิ่งประดิษฐ์ระดับชาติ 2025']
    },
    p2: {
      title: 'ระบบควบคุมฟาร์มอัจฉริยะ ESP32 Cloud & Hydroponics',
      img: 'assets/smart_farm_iot.jpg',
      desc: 'ระบบบริหารจัดการโรงเรือนเกษตรอัจฉริยะ ตรวจวัดค่าปุ๋ย EC, ความชื้นดิน, ค่า pH, อุณหภูมิ และปริมาณแสง ควบคุมปั๊มน้ำแรงดันและหลอดไฟสั่งการผ่านแอปพลิเคชันมือถือ พร้อมส่งการแจ้งเตือนความผิดปกติผ่าน LINE Messaging API',
      specs: ['Microcontroller: ESP32-WROOM-32U', 'Cloud Protocol: MQTT, Node-RED, InfluxDB', 'Notification: LINE Notify API', 'Award: รางวัลสิ่งประดิษฐ์คนรุ่นใหม่ระดับภาค']
    },
    p3: {
      title: 'ชุดบอร์ดไมโครคอนโทรลเลอร์เพื่อการเรียนรู้ SMD',
      img: 'assets/smart_pcb_lab.jpg',
      desc: 'ชุดบอร์ดพัฒนาสมองกลฝังตัวที่ออกแบบและผลิตโดยนักศึกษาแผนกอิเล็กทรอนิกส์ ติดตั้งอุปกรณ์ Surface Mount Technology (SMT) พร้อมวงจรป้องกันแรงดันเกิน วงจรชาร์จแบตเตอรี่ Li-ion และโมดูลจอแสดงผล OLED',
      specs: ['PCB Layers: 2-Layer FR4 Glass Epoxy 1.6mm', 'Chipset: ESP32-S3-WROOM-1', 'Interface: USB-C Native, I2C, SPI, ADC', 'Award: นวัตกรรมดีเด่นประจำปีการศึกษา 2026']
    }
  };

  document.querySelectorAll('.btn-details-modal').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pid = btn.getAttribute('data-proj-id');
      const data = projDetailsData[pid];
      if (!data || !projectModal || !projectModalBody) return;

      projectModalBody.innerHTML = `
        <h2 style="font-size: 1.4rem; margin-bottom: 14px; color: var(--primary);">${data.title}</h2>
        <img src="${data.img}" style="width: 100%; height: 240px; object-fit: cover; border-radius: 12px; margin-bottom: 14px; border: 1px solid var(--border-glow);">
        <p style="font-size: 0.92rem; color: var(--text-sub); margin-bottom: 14px; line-height: 1.6;">${data.desc}</p>
        <h4 style="font-size: 0.95rem; color: var(--primary); margin-bottom: 8px;">คุณสมบัติทางเทคนิค (Tech Specs):</h4>
        <ul style="list-style: none; display: flex; flex-direction: column; gap: 6px; font-family: var(--font-code); font-size: 0.82rem;">
          ${data.specs.map(s => `<li><i class="fas fa-check gold-text"></i> ${s}</li>`).join('')}
        </ul>
      `;
      projectModal.classList.add('show');
      playClickSound();
      bindInteractiveSounds();
    });
  });

  document.getElementById('closeProjectModal')?.addEventListener('click', () => {
    projectModal?.classList.remove('show');
    playClickSound();
  });

  // ------------------------------------------------------------------------
  // 9. FILTER & COUNTERS & FORMS
  // ------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card-item');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.getAttribute('data-filter');
      projectCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) card.style.display = 'flex';
        else card.style.display = 'none';
      });
      playTabSound();
    });
  });

  // Counters
  const statNumbers = document.querySelectorAll('.stat-number-text');
  let animated = false;

  function runCounters() {
    statNumbers.forEach((el) => {
      const target = parseFloat(el.getAttribute('data-target') || '0');
      const suffix = el.getAttribute('data-suffix') || '';
      let count = 0;
      const step = target / 40;
      const interval = setInterval(() => {
        count += step;
        if (count >= target) { count = target; clearInterval(interval); }
        el.textContent = (target % 1 !== 0 ? count.toFixed(1) : Math.floor(count)) + suffix;
      }, 35);
    });
  }

  const statsSection = document.querySelector('.hero-stats-grid');
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !animated) { animated = true; runCounters(); }
    }, { threshold: 0.3 });
    observer.observe(statsSection);
  }

  // Contact Form Submission
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    
    // Get form data
    const fullname = document.getElementById('fullname')?.value || '';
    const email = document.getElementById('email')?.value || '';
    const phone = document.getElementById('phone')?.value || '';
    const level = document.getElementById('level')?.value || '';
    
    if (btn) {
      const originalText = btn.innerHTML;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> กำลังส่งข้อมูล...';
      
      try {
        const response = await fetch('http://localhost:8081/api_enroll.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ fullname, email, phone, level })
        });
        
        const result = await response.json();
        
        if (result.success) {
          playSuccessSound();
          btn.innerHTML = '<i class="fas fa-check-circle"></i> ส่งใบสมัครสำเร็จ รอการอนุมัติจากเจ้าหน้าที่';
          btn.style.background = '#00ff9d';
          btn.style.color = '#000';
          setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.background = '';
            btn.style.color = '';
            contactForm.reset();
          }, 3500);
        } else {
          alert('Error: ' + result.message);
          btn.innerHTML = originalText;
        }
      } catch (error) {
        console.error('Error submitting form:', error);
        alert('เกิดข้อผิดพลาดในการส่งข้อมูล');
        btn.innerHTML = originalText;
      }
    }
  });

  // Mobile Menu Toggle
  const mobileToggleBtn = document.getElementById('mobileToggleBtn');
  const navMenu = document.getElementById('navMenu');
  mobileToggleBtn?.addEventListener('click', () => {
    navMenu?.classList.toggle('active');
    playClickSound();
  });

});
