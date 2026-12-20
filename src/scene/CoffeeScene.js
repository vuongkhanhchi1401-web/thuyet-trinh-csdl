import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { TABLES_META, FK_EDGES } from '../data/schemaMeta.js';

// Tạo texture hạt bokeh / ánh nắng mềm mượt
function createGlowTexture(inner = 'rgba(255, 240, 210, 1)', mid = 'rgba(222, 162, 86, 0.45)', outer = 'rgba(222, 162, 86, 0)') {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, inner);
  g.addColorStop(0.42, mid);
  g.addColorStop(1, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Tạo mặt thẻ siêu nét 2.5x Retina (1280x700) chữ to đậm rõ tuyệt đối cho từng bảng SQL 3D
function createTableCardTexture(table, { isChild = false, accentHex = '#b86b28', theme = 'light', maxAnisotropy = 16 } = {}) {
  const c = document.createElement('canvas');
  c.width = 1280;
  c.height = 700;
  const ctx = c.getContext('2d');
  const isLight = theme === 'light';
  const isJunction = table.type === 'junction';

  // Nền trắng tinh (Light) / nâu đậm (Dark) độ tương phản tuyệt đối
  ctx.fillStyle = isLight ? '#ffffff' : '#1b120d';
  ctx.fillRect(0, 0, 1280, 700);

  // Header đậm chuẩn kiến trúc ERD
  const headerColor = isChild
    ? accentHex
    : isJunction
      ? isLight
        ? '#074d77'
        : '#0c4a6e'
      : isLight
        ? '#2e180c'
        : '#422414';

  ctx.fillStyle = headerColor;
  ctx.fillRect(0, 0, 1280, 295);

  // Thanh nhấn nổi dưới header
  const accent = isChild
    ? accentHex
    : isJunction
      ? isLight
        ? '#0284c7'
        : '#38bdf8'
      : isLight
        ? '#c77424'
        : '#f2be7a';
  ctx.fillStyle = accent;
  ctx.fillRect(0, 282, 1280, 16);

  // Viền khung đậm sắc nét
  ctx.strokeStyle = isLight ? headerColor : accent;
  ctx.lineWidth = 18;
  ctx.strokeRect(9, 9, 1262, 682);

  // Badge loại bảng & số dòng to rõ
  const badgeText = isChild
    ? 'EER SUBCLASS'
    : isJunction
      ? 'LIÊN KẾT N:M'
      : 'THỰC THỂ CHÍNH';
  ctx.font = '800 44px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.fillStyle = isJunction ? '#bae6fd' : '#fde2b8';
  ctx.fillText(badgeText, 56, 90);

  if (table.rowCount !== undefined) {
    ctx.textAlign = 'right';
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 44px "Roboto Mono", Consolas, monospace';
    ctx.fillText(`${table.rowCount} dòng`, 1224, 90);
    ctx.textAlign = 'left';
  }

  // Tên bảng cực lớn, siêu sắc nét
  ctx.fillStyle = '#ffffff';
  ctx.font = '700 108px "Roboto Mono", Consolas, monospace';
  ctx.fillText(table.name, 56, 232);

  // Phụ đề tiếng Việt mực đen espresso cực nét
  ctx.fillStyle = isLight ? '#160c06' : '#fff6eb';
  ctx.font = '800 68px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.fillText(table.label || '', 56, 420);

  // Khối khóa chính PK / thuộc tính riêng đậm nổi bật
  if (table.pk && table.pk.length) {
    ctx.fillStyle = isLight ? '#f7e4ca' : 'rgba(251, 191, 36, 0.24)';
    ctx.fillRect(52, 480, 1176, 148);
    ctx.strokeStyle = isLight ? '#b4621a' : '#fbbf24';
    ctx.lineWidth = 6;
    ctx.strokeRect(52, 480, 1176, 148);
    ctx.fillStyle = isLight ? '#6b2c04' : '#fde68a';
    ctx.font = '700 58px "Roboto Mono", Consolas, monospace';
    ctx.fillText(`PK: ${table.pk.join(', ')}`, 86, 574);
  } else if (table.attr) {
    ctx.fillStyle = isLight ? '#e0f2fe' : 'rgba(56, 189, 248, 0.24)';
    ctx.fillRect(52, 480, 1176, 148);
    ctx.strokeStyle = isLight ? '#0369a1' : '#38bdf8';
    ctx.lineWidth = 6;
    ctx.strokeRect(52, 480, 1176, 148);
    ctx.fillStyle = isLight ? '#064e78' : '#bae6fd';
    ctx.font = '700 54px "Roboto Mono", Consolas, monospace';
    ctx.fillText(`Riêng: ${table.attr}`, 86, 574);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  return tex;
}

// Tạo nhãn bản số FK / nhãn nhánh EER sắc nét độ tương phản cao
function createCardinalityTexture(label, theme = 'light', { width = 320, height = 116, fontSize = 50, accent = null } = {}) {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx = c.getContext('2d');
  const isLight = theme === 'light';

  ctx.fillStyle = isLight ? '#ffffff' : '#241710';
  ctx.strokeStyle = accent || (isLight ? '#9a4c0f' : '#f2be7a');
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.roundRect(10, 12, width - 20, height - 24, (height - 24) / 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = accent || (isLight ? '#4f2104' : '#fff0d6');
  ctx.font = `800 ${fontSize}px "Be Vietnam Pro", "Segoe UI", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, width / 2, height / 2 + 1);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

// Tạo thẻ chữ 'd' (Disjoint) sắc nét ở tâm nút chuyên biệt hóa EER
function createDisjointBadgeTexture(theme = 'light') {
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = 320;
  const ctx = c.getContext('2d');
  const isLight = theme === 'light';

  ctx.beginPath();
  ctx.arc(160, 160, 136, 0, Math.PI * 2);
  ctx.fillStyle = isLight ? '#ffffff' : '#241710';
  ctx.fill();
  ctx.lineWidth = 22;
  ctx.strokeStyle = '#c26919';
  ctx.stroke();

  ctx.fillStyle = isLight ? '#5c2605' : '#fde68a';
  ctx.font = '800 176px "Playfair Display", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('d', 160, 166);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Tạo mặt thẻ bảng hợp nhất Phương pháp 1 (1400x790 chữ cực lớn, đọc rõ từ cuối lớp!)
function createPp1UnifiedTexture(theme = 'light', maxAnisotropy = 16) {
  const c = document.createElement('canvas');
  c.width = 1400;
  c.height = 790;
  const ctx = c.getContext('2d');
  const isLight = theme === 'light';

  ctx.fillStyle = isLight ? '#ffffff' : '#1b120d';
  ctx.fillRect(0, 0, 1400, 790);

  ctx.fillStyle = isLight ? '#2c170b' : '#402212';
  ctx.fillRect(0, 0, 1400, 206);
  ctx.fillStyle = '#059669';
  ctx.fillRect(0, 198, 1400, 14);

  ctx.strokeStyle = '#059669';
  ctx.lineWidth = 18;
  ctx.strokeRect(9, 9, 1382, 772);

  ctx.font = '800 36px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.fillStyle = '#6ee7b7';
  ctx.fillText('PHƯƠNG PHÁP 1 · ĐÃ CHỌN (1 BẢNG DUY NHẤT)', 52, 72);

  ctx.fillStyle = '#ffffff';
  ctx.font = '700 88px "Roboto Mono", Consolas, monospace';
  ctx.fillText('NHANVIEN', 52, 168);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#fde6c4';
  ctx.font = '700 42px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.fillText('Không cần JOIN', 1344, 162);
  ctx.textAlign = 'left';

  const cols = [
    { name: 'MaNV', badge: 'PK', desc: 'Khóa chính chung (VARCHAR 10)', bg: '#f7e4ca', fg: '#6b2c04' },
    { name: 'HoTen', badge: 'CHUNG', desc: 'Họ tên nhân viên (NVARCHAR 100)', bg: '#ece3d8', fg: '#362114' },
    { name: 'LoaiNV', badge: 'PHÂN LOẠI', desc: "N'Pha chế'  hoặc  N'Phục vụ'", bg: '#e0f2fe', fg: '#074d77' },
    { name: 'ChungChi', badge: 'PHA CHẾ', desc: 'Bắt buộc khi Pha chế (ngược lại NULL)', bg: '#fef3c7', fg: '#92400e' },
    { name: 'KhuVucPhuTrach', badge: 'PHỤC VỤ', desc: 'Bắt buộc khi Phục vụ (ngược lại NULL)', bg: '#d1fae5', fg: '#065f46' },
  ];

  cols.forEach((col, i) => {
    const y = 240 + i * 88;
    ctx.fillStyle = isLight ? '#f7f1e8' : 'rgba(255,255,255,0.08)';
    ctx.fillRect(46, y, 1308, 74);

    ctx.fillStyle = isLight ? '#160c06' : '#ffffff';
    ctx.font = '700 36px "Roboto Mono", Consolas, monospace';
    ctx.fillText(col.name, 68, y + 50);

    ctx.fillStyle = col.bg;
    ctx.fillRect(425, y + 12, 232, 50);
    ctx.fillStyle = col.fg;
    ctx.font = '800 28px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(col.badge, 541, y + 48);
    ctx.textAlign = 'left';

    ctx.fillStyle = isLight ? '#332014' : '#f2e6d8';
    ctx.font = '600 32px "Be Vietnam Pro", "Segoe UI", sans-serif';
    ctx.fillText(col.desc, 682, y + 49);
  });

  // Footer CHECK Toàn phần & Rời nhau
  ctx.fillStyle = isLight ? '#d1fae5' : 'rgba(16, 185, 129, 0.26)';
  ctx.fillRect(46, 694, 1308, 64);
  ctx.fillStyle = isLight ? '#065f46' : '#a7f3d0';
  ctx.font = '700 33px "Be Vietnam Pro", "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('CHECK: Đảm bảo tuyệt đối Toàn phần & Rời nhau trên SQL Server', 700, 738);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  return tex;
}

// Tạo hạt cà phê rang 3D chân thực có rãnh giữa
function createCoffeeBeanGeometry() {
  const geo = new THREE.SphereGeometry(0.19, 24, 18);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    v.z *= 1.5;
    v.y *= 0.62;
    v.x *= 0.96;
    if (v.y > 0) {
      const crease = Math.exp(-Math.pow((v.x - Math.sin(v.z * 7.2) * 0.015) / 0.036, 2));
      v.y -= crease * 0.082;
      v.y *= 0.72;
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

export class CoffeeScene {
  constructor(canvas, { onTableSelect, onEerSelect, initialTheme = 'light' } = {}) {
    this.canvas = canvas;
    this.onTableSelect = onTableSelect || (() => {});
    this.onEerSelect = onEerSelect || (() => {});
    this.theme = initialTheme;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0xf6efe5, 0.02);

    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
    this.camera.position.set(0, 2.65, 6.7);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.maxAnisotropy = Math.min(16, this.renderer.capabilities.getMaxAnisotropy());

    // Studio PBR IBL Environment (làm gốm sứ, vàng 24K & pha lê phản chiếu như thật!)
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.enablePan = false;
    this.controls.minDistance = 3.8;
    this.controls.maxDistance = 32.0;
    // Bật tương tác 3D liên tục ngay cả khi đang mở thẻ nội dung!
    this.controls.enabled = true;

    this.interactiveMode = false;
    this.userControlled = false;
    this.isTransitioning = true;
    this.viewOffsetRatio = -0.245;
    this.targetViewOffsetRatio = -0.245;
    this.pointerDownPos = { x: 0, y: 0 };
    this.currentWorld = 'hero';
    this.selectedTable = null;
    this.hoveredTable = null;
    this.eerMode = 'eer';
    this.selectedEerNode = 'NHANVIEN';
    this.hoveredEerNode = null;
    this.acidState = 'idle';
    this.triggerFlash = { type: null, energy: 0 };
    this.cameraShake = 0;

    this.camTargetPos = new THREE.Vector3(0, 2.65, 6.7);
    this.camTargetLook = new THREE.Vector3(0, 0.05, 0);
    this.currentLook = new THREE.Vector3(0, 0.05, 0);

    // Khi người dùng kéo chuột hoặc cuộn zoom, nhường toàn quyền camera cho OrbitControls ngay lập tức
    this.controls.addEventListener('start', () => {
      this.userControlled = true;
      this.isTransitioning = false;
    });

    this.pointer = new THREE.Vector2(0, 0);
    this.raycaster = new THREE.Raycaster();
    this.clock = new THREE.Clock();

    this._setupLights();
    this._setupAmbientAtmosphere();
    this._setupHeroWorld();
    this._setupSchemaWorld();
    this._setupEerWorld();
    this._setupChartWorld();
    this._setupReactiveWorld();

    this.setTheme(initialTheme);
    this._bindEvents();
    this.setWorld('hero');
    this.viewOffsetRatio = this.targetViewOffsetRatio;
    this.camera.position.copy(this.camTargetPos);
    this._applyCameraViewOffset();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        this.setTheme(this.theme);
      });
    }
    this._animate();
  }

  _setupLights() {
    this.ambientLight = new THREE.AmbientLight(0xfff5e8, 1.05);
    this.scene.add(this.ambientLight);

    // Ánh nắng sớm ấm áp từ góc trên phải
    this.keyLight = new THREE.DirectionalLight(0xfff1dc, 2.4);
    this.keyLight.position.set(6, 10, 7);
    this.scene.add(this.keyLight);

    // Ánh sáng hắt mật ong tạo đường viền sang trọng
    this.rimLight = new THREE.PointLight(0xf3b366, 2.8, 26);
    this.rimLight.position.set(-6, 4, -4);
    this.scene.add(this.rimLight);

    // Ánh fill mát dịu cân bằng màu sứ & kính
    this.fillLight = new THREE.PointLight(0x8ecae6, 1.35, 24);
    this.fillLight.position.set(5, -2, -5);
    this.scene.add(this.fillLight);
  }

  _setupAmbientAtmosphere() {
    // 460 hạt ánh nắng / bụi vàng trôi bồng bềnh
    const count = 460;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 18 - 2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.dustMat = new THREE.PointsMaterial({
      size: 0.22,
      map: createGlowTexture('rgba(255,255,255,0.95)', 'rgba(217,148,66,0.5)', 'rgba(217,148,66,0)'),
      color: 0xd99442,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    this.dustPoints = new THREE.Points(geo, this.dustMat);
    this.scene.add(this.dustPoints);

    // Vòng astrolabe đồng vàng mảnh sang trọng
    this.ringsGroup = new THREE.Group();
    const ringConfigs = [
      { r: 5.2, tube: 0.01, op: 0.26, rx: Math.PI / 2.2, ry: 0.2 },
      { r: 6.9, tube: 0.008, op: 0.18, rx: Math.PI / 1.8, ry: -0.35 },
      { r: 8.6, tube: 0.006, op: 0.12, rx: Math.PI / 2.5, ry: 0.5 },
    ];
    this.ringMats = [];
    ringConfigs.forEach((cfg) => {
      const mat = new THREE.MeshBasicMaterial({ color: 0xc5863d, transparent: true, opacity: cfg.op });
      const m = new THREE.Mesh(new THREE.TorusGeometry(cfg.r, cfg.tube, 12, 128), mat);
      m.rotation.set(cfg.rx, cfg.ry, 0);
      this.ringsGroup.add(m);
      this.ringMats.push(mat);
    });
    this.scene.add(this.ringsGroup);
  }

  _setupHeroWorld() {
    this.heroGroup = new THREE.Group();
    this.cupAssembly = new THREE.Group();

    // Vật liệu gốm sứ ngà bóng (Light) / gốm đen ánh đồng (Dark)
    this.ceramicMat = new THREE.MeshPhysicalMaterial({
      color: 0xfbf5ec,
      roughness: 0.14,
      metalness: 0.04,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    });

    this.goldMat = new THREE.MeshStandardMaterial({
      color: 0xe2ae62,
      roughness: 0.18,
      metalness: 0.94,
    });

    // 1. Đĩa lót sứ tinh xảo
    const saucerPts = [
      new THREE.Vector2(0.0, -0.05),
      new THREE.Vector2(0.85, -0.05),
      new THREE.Vector2(1.48, 0.02),
      new THREE.Vector2(1.98, 0.18),
      new THREE.Vector2(2.02, 0.22),
      new THREE.Vector2(1.91, 0.24),
      new THREE.Vector2(1.36, 0.09),
      new THREE.Vector2(0.82, 0.03),
      new THREE.Vector2(0.0, 0.03),
    ];
    const saucer = new THREE.Mesh(new THREE.LatheGeometry(saucerPts, 72), this.ceramicMat);
    saucer.position.y = -0.95;
    this.cupAssembly.add(saucer);

    const saucerRim = new THREE.Mesh(new THREE.TorusGeometry(1.97, 0.022, 16, 84), this.goldMat);
    saucerRim.rotation.x = Math.PI / 2;
    saucerRim.position.y = -0.73;
    this.cupAssembly.add(saucerRim);

    // 2. Thìa cà phê vàng 24K đặt tinh tế trên mép đĩa
    const spoonGroup = new THREE.Group();
    const spoonStemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.7, 0.04, 0),
      new THREE.Vector3(0.0, 0.02, 0),
      new THREE.Vector3(0.75, 0.09, 0),
    ]);
    const spoonStem = new THREE.Mesh(new THREE.TubeGeometry(spoonStemCurve, 24, 0.028, 12, false), this.goldMat);
    spoonGroup.add(spoonStem);
    const spoonBowl = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 14), this.goldMat);
    spoonBowl.scale.set(1.4, 0.28, 0.85);
    spoonBowl.position.set(-0.82, 0.04, 0);
    spoonGroup.add(spoonBowl);
    spoonGroup.position.set(0.35, -0.82, 1.38);
    spoonGroup.rotation.y = -0.28;
    spoonGroup.rotation.x = 0.08;
    this.cupAssembly.add(spoonGroup);

    // 3. Tách Espresso gốm sứ cao cấp viền vàng 24K
    const cupPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.68, 0.0),
      new THREE.Vector2(0.86, 0.18),
      new THREE.Vector2(1.08, 0.74),
      new THREE.Vector2(1.2, 1.4),
      new THREE.Vector2(1.24, 1.64),
      new THREE.Vector2(1.15, 1.66),
      new THREE.Vector2(1.09, 1.4),
      new THREE.Vector2(0.95, 0.68),
      new THREE.Vector2(0.66, 0.14),
      new THREE.Vector2(0.0, 0.12),
    ];
    const cup = new THREE.Mesh(new THREE.LatheGeometry(cupPts, 72), this.ceramicMat);
    cup.position.y = -0.9;
    this.cupAssembly.add(cup);

    // Viền vàng miệng tách + vòng chân tách
    const cupLip = new THREE.Mesh(new THREE.TorusGeometry(1.195, 0.028, 18, 84), this.goldMat);
    cupLip.rotation.x = Math.PI / 2;
    cupLip.position.y = 0.74;
    this.cupAssembly.add(cupLip);

    const cupBaseRing = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.02, 14, 64), this.goldMat);
    cupBaseRing.rotation.x = Math.PI / 2;
    cupBaseRing.position.y = -0.86;
    this.cupAssembly.add(cupBaseRing);

    // Quai tách cong tinh xảo viền vàng
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.15, 0.45, 0),
      new THREE.Vector3(1.66, 0.4, 0),
      new THREE.Vector3(1.78, -0.02, 0),
      new THREE.Vector3(1.54, -0.44, 0),
      new THREE.Vector3(0.97, -0.52, 0),
    ]);
    const handle = new THREE.Mesh(new THREE.TubeGeometry(handleCurve, 40, 0.088, 16, false), this.ceramicMat);
    this.cupAssembly.add(handle);

    // 4. Lớp Latte Art Rosetta & Crema Caramel xoáy động bằng Custom GLSL Shader
    this.cremaUniforms = { uTime: { value: 0 } };
    const cremaMat = new THREE.ShaderMaterial({
      uniforms: this.cremaUniforms,
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vec2 p = (vUv - 0.5) * 2.0;
          float r = length(p);
          float a = atan(p.y, p.x);

          // Xoáy caramel nhẹ nhàng
          float swirl1 = sin(a * 3.0 + r * 6.0 - uTime * 0.65) * 0.5 + 0.5;
          float swirl2 = sin(a * 5.0 - r * 8.5 + uTime * 0.45) * 0.5 + 0.5;

          // Hình trái tim / lá latte art ở trung tâm
          vec2 hp = vec2(p.x * 1.15, (p.y + 0.08) * 1.1);
          float rot = sin(uTime * 0.35) * 0.12;
          mat2 R = mat2(cos(rot), -sin(rot), sin(rot), cos(rot));
          hp = R * hp;
          float heart = pow(hp.x * hp.x + hp.y * hp.y - 0.32, 3.0) - hp.x * hp.x * hp.y * hp.y * hp.y * 2.2;
          float heartFoam = 1.0 - smoothstep(-0.015, 0.035, heart);
          float innerRings = smoothstep(0.58, 0.92, sin(r * 15.0 - uTime * 0.8) * 0.5 + 0.5) * heartFoam * 0.35;

          vec3 richEspresso = vec3(0.22, 0.10, 0.04);
          vec3 caramelCrema = vec3(0.76, 0.47, 0.21);
          vec3 silkyFoam = vec3(0.99, 0.94, 0.86);

          vec3 col = mix(richEspresso, caramelCrema, smoothstep(0.12, 0.9, r) * 0.72 + swirl1 * 0.3);
          float wisps = smoothstep(0.68, 0.94, swirl1 * swirl2) * (1.0 - smoothstep(0.55, 0.92, r));
          col = mix(col, silkyFoam, clamp(heartFoam * 0.72 + wisps * 0.45 + innerRings, 0.0, 0.92));
          col += vec3(0.92, 0.68, 0.36) * smoothstep(0.84, 1.0, r) * 0.32;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const crema = new THREE.Mesh(new THREE.CircleGeometry(1.13, 64), cremaMat);
    crema.rotation.x = -Math.PI / 2;
    crema.position.y = 0.56;
    this.cupAssembly.add(crema);

    // 5. Làn khói hương cà phê bốc lên mềm mại
    this.steamUniforms = {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(0xc98a4b) },
      uOpacity: { value: 0.22 },
    };
    this.steamMat = new THREE.ShaderMaterial({
      uniforms: this.steamUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 pos = position;
          pos.x += sin(pos.y * 2.5 - uTime * 1.45 + pos.x * 2.0) * 0.22 * uv.y;
          pos.z += cos(pos.y * 2.1 - uTime * 1.15) * 0.14 * uv.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float horiz = pow(clamp(1.0 - abs(vUv.x - 0.5) * 2.0, 0.0, 1.0), 2.1);
          float vert = smoothstep(0.0, 0.2, vUv.y) * (1.0 - smoothstep(0.45, 1.0, vUv.y));
          float wisp = sin(vUv.y * 9.5 - uTime * 1.8) * 0.25 + 0.75;
          gl_FragColor = vec4(uColor, horiz * vert * wisp * uOpacity);
        }
      `,
    });
    for (let i = 0; i < 6; i++) {
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 2.35, 10, 24), this.steamMat);
      plane.position.set(
        (Math.random() - 0.5) * 0.42,
        1.7 + (i % 2) * 0.16,
        (Math.random() - 0.5) * 0.42
      );
      plane.rotation.y = (i / 6) * Math.PI;
      this.cupAssembly.add(plane);
    }

    // Vòng hào quang đồng vàng thanh lịch bao quanh tách
    const cupHalo = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.012, 12, 108),
      new THREE.MeshStandardMaterial({ color: 0xd99b4e, metalness: 0.85, roughness: 0.25, transparent: true, opacity: 0.45 })
    );
    cupHalo.rotation.set(Math.PI / 2.25, 0.22, 0);
    cupHalo.position.y = -0.1;
    this.cupAssembly.add(cupHalo);

    this.cupAssembly.position.set(2.55, -0.22, 0);
    this.cupAssembly.rotation.z = -0.05;
    this.heroGroup.add(this.cupAssembly);

    // 6. 32 hạt cà phê rang nâu cánh gián bóng bẩy bay quanh tách
    const beanGeo = createCoffeeBeanGeometry();
    const beanMat = new THREE.MeshPhysicalMaterial({
      color: 0x4a2511,
      roughness: 0.28,
      metalness: 0.06,
      clearcoat: 0.45,
      clearcoatRoughness: 0.32,
    });
    this.beans = [];
    for (let i = 0; i < 20; i++) {
      const bean = new THREE.Mesh(beanGeo, beanMat);
      const radius = 1.65 + Math.random() * 0.78;
      const angle = (i / 20) * Math.PI * 2 + Math.random() * 0.28;
      const yBase = (Math.random() - 0.45) * 2.1;
      const s = 0.48 + Math.random() * 0.34;
      bean.scale.setScalar(s);
      bean.userData = {
        radius,
        angle,
        speed: 0.13 + Math.random() * 0.17,
        yBase,
        bobAmp: 0.12 + Math.random() * 0.18,
        rotSpeed: new THREE.Vector3(
          (Math.random() - 0.5) * 0.75,
          (Math.random() - 0.5) * 0.88,
          (Math.random() - 0.5) * 0.58
        ),
      };
      bean.rotation.set(Math.random() * 6, Math.random() * 6, Math.random() * 6);
      this.cupAssembly.add(bean);
      this.beans.push(bean);
    }

    this.scene.add(this.heroGroup);
  }

  _setupSchemaWorld() {
    this.schemaGroup = new THREE.Group();
    this.tableNodes = new Map();
    this.tableMeshesForRay = [];
    this.fkEdgesMeshes = [];
    this.fkPulses = [];
    this.fkLabelSprites = [];
    this.eerSubMeshes = [];

    const posMap = {};

    TABLES_META.forEach((tbl) => {
      const group = new THREE.Group();
      const [x, y, z] = tbl.pos3D;
      group.position.set(x, y, z);
      posMap[tbl.name] = new THREE.Vector3(x, y, z);

      const isJunction = tbl.type === 'junction';
      const accentHex = isJunction ? 0x0284c7 : 0xc27832;

      const cardTex = createTableCardTexture(tbl, { theme: this.theme, maxAnisotropy: this.maxAnisotropy });
      const sideMat = new THREE.MeshStandardMaterial({
        color: 0xc29568,
        roughness: 0.3,
        metalness: 0.45,
        fog: false,
      });
      // toneMapped: false + fog: false giúp chữ 3D sắc nét 100%, giữ nguyên độ tương phản đen/trắng thực!
      const faceMat = new THREE.MeshBasicMaterial({
        map: cardTex,
        fog: false,
        toneMapped: false,
      });

      const boxGeo = new THREE.BoxGeometry(2.64, 1.44, 0.28);
      const mesh = new THREE.Mesh(boxGeo, [sideMat, sideMat, sideMat, sideMat, faceMat, faceMat]);
      mesh.userData = { tableName: tbl.name, meta: tbl };
      group.add(mesh);

      const edgeMat = new THREE.LineBasicMaterial({
        color: accentHex,
        transparent: true,
        opacity: 0.85,
      });
      const wire = new THREE.LineSegments(new THREE.EdgesGeometry(boxGeo), edgeMat);
      group.add(wire);

      group.userData = {
        baseY: y,
        targetZ: 0,
        mesh,
        wire,
        sideMat,
        faceMat,
        edgeMat,
        meta: tbl,
        accentHex,
      };
      this.schemaGroup.add(group);
      this.tableNodes.set(tbl.name, group);
      this.tableMeshesForRay.push(mesh);
    });

    // 7 đường kết nối FK phẳng cân đối + hạt sáng + nhãn bản số nằm đúng giữa khoảng trống
    const pulseGeo = new THREE.SphereGeometry(0.08, 14, 14);
    FK_EDGES.forEach((edge, idx) => {
      const p1 = posMap[edge.from];
      const p2 = posMap[edge.to];
      const mid = p1.clone().add(p2).multiplyScalar(0.5);
      mid.z = -0.35;

      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
      const tubeMat = new THREE.MeshBasicMaterial({
        color: 0xb4631e,
        transparent: true,
        opacity: 0.58,
        fog: false,
      });
      const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.028, 8, false), tubeMat);
      tube.userData = { from: edge.from, to: edge.to };
      this.schemaGroup.add(tube);
      this.fkEdgesMeshes.push(tube);

      // Nhãn bản số Crow's Foot đặt đúng tâm khoảng hở rộng giữa hai bảng (không bao giờ đè chữ!)
      const labelTex = createCardinalityTexture(edge.label, this.theme);
      const spriteMat = new THREE.SpriteMaterial({
        map: labelTex,
        transparent: true,
        opacity: 1.0,
        fog: false,
        toneMapped: false,
        depthTest: false,
      });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.position.set((p1.x + p2.x) * 0.5, (p1.y + p2.y) * 0.5, 0.26);
      sprite.scale.set(0.76, 0.28, 1);
      sprite.userData = { from: edge.from, to: edge.to, label: edge.label };
      this.schemaGroup.add(sprite);
      this.fkLabelSprites.push(sprite);

      for (let k = 0; k < 2; k++) {
        const orb = new THREE.Mesh(
          pulseGeo,
          new THREE.MeshBasicMaterial({ color: 0xe69838, transparent: true, opacity: 0.96, fog: false })
        );
        this.schemaGroup.add(orb);
        this.fkPulses.push({
          orb,
          curve,
          t: (idx * 0.17 + k * 0.5) % 1,
          speed: 0.24 + (idx % 3) * 0.04,
          from: edge.from,
          to: edge.to,
        });
      }
    });

    this.schemaGroup.visible = false;
    this.scene.add(this.schemaGroup);
  }

  // Sân khấu 3D chuyên biệt cho Slide 05: Mô hình EER & Biến hình sống động PP1 / PP2
  _setupEerWorld() {
    this.eerStageGroup = new THREE.Group();
    this.eerNodes = new Map();
    this.eerMeshesForRay = [];
    this.eerPulses = [];
    this.eerLabelSprites = [];

    const eerSpecs = [
      {
        id: 'NHANVIEN',
        name: 'NHANVIEN',
        label: 'Lớp cha · Thuộc tính chung',
        pk: ['MaNV', 'HoTen'],
        rowCount: 6,
        type: 'core',
        isChild: false,
        color: '#b86b28',
        hex: 0xc27832,
        posEer: new THREE.Vector3(0, 2.25, 0),
        posPp2: new THREE.Vector3(0, 2.15, 0),
      },
      {
        id: 'NV_PHACHE',
        name: 'NV_PHACHE',
        label: 'Nhân viên Pha chế',
        attr: 'ChungChi',
        rowCount: 3,
        type: 'core',
        isChild: true,
        color: '#b45309',
        hex: 0xd97706,
        posEer: new THREE.Vector3(-2.45, -2.0, 0),
        posPp2: new THREE.Vector3(-2.55, -1.75, 0),
      },
      {
        id: 'NV_PHUCVU',
        name: 'NV_PHUCVU',
        label: 'Nhân viên Phục vụ',
        attr: 'KhuVucPhuTrach',
        rowCount: 3,
        type: 'junction',
        isChild: true,
        color: '#0369a1',
        hex: 0x0284c7,
        posEer: new THREE.Vector3(2.45, -2.0, 0),
        posPp2: new THREE.Vector3(2.55, -1.75, 0),
      },
    ];

    const boxGeo = new THREE.BoxGeometry(2.86, 1.56, 0.3);
    eerSpecs.forEach((spec) => {
      const grp = new THREE.Group();
      grp.position.copy(spec.posEer);

      const tex = createTableCardTexture(spec, {
        isChild: spec.isChild,
        accentHex: spec.color,
        theme: this.theme,
        maxAnisotropy: this.maxAnisotropy,
      });
      const sideMat = new THREE.MeshStandardMaterial({ color: 0xc29568, roughness: 0.28, metalness: 0.45, fog: false });
      const faceMat = new THREE.MeshBasicMaterial({ map: tex, fog: false, toneMapped: false });
      const mesh = new THREE.Mesh(boxGeo, [sideMat, sideMat, sideMat, sideMat, faceMat, faceMat]);
      mesh.userData = { eerId: spec.id };
      grp.add(mesh);

      const edgeMat = new THREE.LineBasicMaterial({ color: spec.hex, transparent: true, opacity: 0.9 });
      grp.add(new THREE.LineSegments(new THREE.EdgesGeometry(boxGeo), edgeMat));

      grp.userData = {
        spec,
        sideMat,
        faceMat,
        edgeMat,
        targetPos: spec.posEer.clone(),
        targetScale: 1.0,
      };
      this.eerStageGroup.add(grp);
      this.eerNodes.set(spec.id, grp);
      this.eerMeshesForRay.push(mesh);
    });

    // Khối bảng hợp nhất to & cực sắc nét cho Phương pháp 1 (1 bảng NHANVIEN duy nhất)
    this.eerPp1Group = new THREE.Group();
    this.eerPp1Group.position.set(0, 0.05, 0.15);
    const pp1Geo = new THREE.BoxGeometry(6.15, 3.45, 0.32);
    this.eerPp1SideMat = new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.25, metalness: 0.55, fog: false });
    this.eerPp1FaceMat = new THREE.MeshBasicMaterial({
      map: createPp1UnifiedTexture(this.theme, this.maxAnisotropy),
      fog: false,
      toneMapped: false,
    });
    this.eerPp1Group.add(
      new THREE.Mesh(pp1Geo, [
        this.eerPp1SideMat,
        this.eerPp1SideMat,
        this.eerPp1SideMat,
        this.eerPp1SideMat,
        this.eerPp1FaceMat,
        this.eerPp1FaceMat,
      ])
    );
    this.eerPp1Group.add(
      new THREE.LineSegments(
        new THREE.EdgesGeometry(pp1Geo),
        new THREE.LineBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.95 })
      )
    );
    this.eerPp1Group.scale.setScalar(0.001);
    this.eerPp1Group.visible = false;
    this.eerStageGroup.add(this.eerPp1Group);

    // Cụm kết nối EER: Nét đôi Toàn phần + Quả cầu xoay & Vòng vàng (d) Rời nhau + 2 nhánh xuống lớp con
    this.eerConnectorGroup = new THREE.Group();
    const dPos = new THREE.Vector3(0, 0.15, 0.12);

    // Nét đôi Toàn phần (Total specialization)
    const dblMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      emissive: 0xb45309,
      emissiveIntensity: 0.35,
      metalness: 0.78,
      roughness: 0.22,
      fog: false,
    });
    [-0.085, 0.085].forEach((dx) => {
      const c = new THREE.LineCurve3(new THREE.Vector3(dx, 1.56, 0), new THREE.Vector3(dx, 0.56, 0.1));
      this.eerConnectorGroup.add(new THREE.Mesh(new THREE.TubeGeometry(c, 8, 0.032, 10, false), dblMat));
    });

    // Vòng vàng 3D quay quanh nút (d)
    this.eerHubRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.62, 0.028, 16, 72),
      new THREE.MeshStandardMaterial({ color: 0xe3a857, metalness: 0.9, roughness: 0.18, fog: false })
    );
    this.eerHubRing.position.copy(dPos);
    this.eerConnectorGroup.add(this.eerHubRing);

    this.eerHubRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(0.78, 0.018, 12, 72),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.8, roughness: 0.25, transparent: true, opacity: 0.7, fog: false })
    );
    this.eerHubRing2.position.copy(dPos);
    this.eerConnectorGroup.add(this.eerHubRing2);

    // Biểu tượng chữ 'd' sắc nét ở trung tâm
    this.eerDSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: createDisjointBadgeTexture(this.theme),
        transparent: true,
        fog: false,
        toneMapped: false,
        depthTest: false,
      })
    );
    this.eerDSprite.position.set(dPos.x, dPos.y, dPos.z + 0.15);
    this.eerDSprite.scale.set(1.02, 1.02, 1);
    this.eerConnectorGroup.add(this.eerDSprite);

    // Nhãn "Toàn phần · Rời nhau" sắc nét đặt bên phải cụm (d)
    const totalOpts = { width: 520, height: 112, fontSize: 42 };
    const totalLabel = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: createCardinalityTexture('Toàn phần · Rời nhau', this.theme, totalOpts),
        transparent: true,
        fog: false,
        toneMapped: false,
        depthTest: false,
      })
    );
    totalLabel.position.set(2.15, 0.52, 0.25);
    totalLabel.scale.set(2.38, 0.51, 1);
    totalLabel.userData = { label: 'Toàn phần · Rời nhau', opts: totalOpts };
    this.eerConnectorGroup.add(totalLabel);
    this.eerLabelSprites.push(totalLabel);

    // 2 nhánh cong phát sáng từ (d) xuống NV_PHACHE & NV_PHUCVU + hạt sáng chạy dọc
    const branches = [
      { to: new THREE.Vector3(-2.45, -1.32, 0), hex: 0xd97706, label: "LoaiNV = N'Pha chế'", accent: '#92400e', lx: -1.92, ly: -0.58 },
      { to: new THREE.Vector3(2.45, -1.32, 0), hex: 0x0284c7, label: "LoaiNV = N'Phục vụ'", accent: '#074d77', lx: 1.92, ly: -0.58 },
    ];
    const orbGeo = new THREE.SphereGeometry(0.082, 14, 14);
    branches.forEach((b, idx) => {
      const mid = dPos.clone().add(b.to).multiplyScalar(0.5);
      mid.y += 0.28;
      const curve = new THREE.QuadraticBezierCurve3(dPos, mid, b.to);
      this.eerConnectorGroup.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(curve, 28, 0.032, 10, false),
          new THREE.MeshBasicMaterial({ color: b.hex, transparent: true, opacity: 0.9, fog: false, toneMapped: false })
        )
      );

      const bOpts = { width: 520, height: 108, fontSize: 38, accent: b.accent };
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: createCardinalityTexture(b.label, this.theme, bOpts),
          transparent: true,
          fog: false,
          toneMapped: false,
          depthTest: false,
        })
      );
      sp.position.set(b.lx, b.ly, 0.28);
      sp.scale.set(2.22, 0.46, 1);
      sp.userData = { label: b.label, opts: bOpts };
      this.eerConnectorGroup.add(sp);
      this.eerLabelSprites.push(sp);

      for (let k = 0; k < 2; k++) {
        const orb = new THREE.Mesh(orbGeo, new THREE.MeshBasicMaterial({ color: b.hex, fog: false, toneMapped: false }));
        this.eerConnectorGroup.add(orb);
        this.eerPulses.push({ orb, curve, t: (idx * 0.25 + k * 0.5) % 1, speed: 0.32 });
      }
    });

    this.eerStageGroup.add(this.eerConnectorGroup);

    // Cụm kết nối Phương pháp 2 (FK/PK JOIN từ 2 bảng con lên bảng cha)
    this.eerPp2Group = new THREE.Group();
    const pp2Branches = [
      { from: new THREE.Vector3(-2.55, -1.06, 0), to: new THREE.Vector3(-0.75, 1.46, 0), hex: 0xd97706 },
      { from: new THREE.Vector3(2.55, -1.06, 0), to: new THREE.Vector3(0.75, 1.46, 0), hex: 0x0284c7 },
    ];
    pp2Branches.forEach((b) => {
      const mid = b.from.clone().add(b.to).multiplyScalar(0.5);
      mid.z = -0.25;
      const curve = new THREE.QuadraticBezierCurve3(b.from, mid, b.to);
      this.eerPp2Group.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(curve, 24, 0.032, 10, false),
          new THREE.MeshBasicMaterial({ color: b.hex, transparent: true, opacity: 0.88, fog: false, toneMapped: false })
        )
      );
      const orb = new THREE.Mesh(orbGeo, new THREE.MeshBasicMaterial({ color: b.hex, fog: false, toneMapped: false }));
      this.eerPp2Group.add(orb);
      this.eerPulses.push({ orb, curve, t: 0.2, speed: 0.35 });
    });

    const pp2Opts = { width: 820, height: 116, fontSize: 38, accent: '#92400e' };
    const pp2Badge = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: createCardinalityTexture('FK MaNV → PK · Phải JOIN & viết Trigger', this.theme, pp2Opts),
        transparent: true,
        fog: false,
        toneMapped: false,
        depthTest: false,
      })
    );
    pp2Badge.position.set(0, 0.2, 0.28);
    pp2Badge.scale.set(3.75, 0.53, 1);
    pp2Badge.userData = { label: 'FK MaNV → PK · Phải JOIN & viết Trigger', opts: pp2Opts };
    this.eerPp2Group.add(pp2Badge);
    this.eerLabelSprites.push(pp2Badge);

    this.eerPp2Group.visible = false;
    this.eerStageGroup.add(this.eerPp2Group);

    this.eerStageGroup.visible = false;
    this.scene.add(this.eerStageGroup);
  }

  _setupChartWorld() {
    this.chartGroup = new THREE.Group();

    this.chartBaseMat = new THREE.MeshPhysicalMaterial({
      color: 0xf4eadb,
      roughness: 0.25,
      metalness: 0.18,
      clearcoat: 0.5,
    });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(4.3, 4.5, 0.14, 64), this.chartBaseMat);
    base.position.y = -1.85;
    this.chartGroup.add(base);

    const baseRing = new THREE.Mesh(
      new THREE.TorusGeometry(4.35, 0.025, 12, 96),
      new THREE.MeshStandardMaterial({ color: 0xd99b4e, metalness: 0.85, roughness: 0.25 })
    );
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = -1.78;
    this.chartGroup.add(baseRing);

    this.chartBars = [];
    for (let i = 0; i < 12; i++) {
      const geo = new THREE.BoxGeometry(0.48, 1, 0.48);
      const mat = new THREE.MeshPhysicalMaterial({
        color: 0xd48b3c,
        roughness: 0.18,
        metalness: 0.35,
        clearcoat: 0.7,
        transparent: true,
        opacity: 0.92,
      });
      const bar = new THREE.Mesh(geo, mat);
      bar.userData = { targetH: 1, targetColor: new THREE.Color(0xd48b3c), active: false };
      this.chartGroup.add(bar);
      this.chartBars.push(bar);
    }

    this.chartGroup.position.set(2.2, -0.15, -1.9);
    this.chartGroup.visible = false;
    this.scene.add(this.chartGroup);
  }

  _setupReactiveWorld() {
    this.reactiveGroup = new THREE.Group();

    this.coreMesh = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.18, 1),
      new THREE.MeshPhysicalMaterial({
        color: 0xe3a857,
        emissive: 0x995816,
        emissiveIntensity: 0.28,
        roughness: 0.14,
        metalness: 0.78,
        clearcoat: 0.8,
        flatShading: true,
      })
    );
    this.reactiveGroup.add(this.coreMesh);

    this.coreWire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.48, 1),
      new THREE.MeshBasicMaterial({ color: 0xc98332, wireframe: true, transparent: true, opacity: 0.35 })
    );
    this.reactiveGroup.add(this.coreWire);

    this.gyroRings = [];
    const ringSpecs = [
      { r: 2.25, tube: 0.036, col: 0xd9923b },
      { r: 2.95, tube: 0.028, col: 0x0284c7 },
      { r: 3.65, tube: 0.022, col: 0x059669 },
    ];
    ringSpecs.forEach((s) => {
      const m = new THREE.Mesh(
        new THREE.TorusGeometry(s.r, s.tube, 16, 108),
        new THREE.MeshStandardMaterial({
          color: s.col,
          emissive: s.col,
          emissiveIntensity: 0.28,
          roughness: 0.2,
          metalness: 0.78,
        })
      );
      this.reactiveGroup.add(m);
      this.gyroRings.push(m);
    });

    const pCount = 160;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const a = (i / pCount) * Math.PI * 2;
      const r = 2.2 + (Math.random() - 0.5) * 1.4;
      pPos[i * 3] = Math.cos(a) * r;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 1.4;
      pPos[i * 3 + 2] = Math.sin(a) * r;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    this.acidParticles = new THREE.Points(
      pGeo,
      new THREE.PointsMaterial({
        size: 0.16,
        map: createGlowTexture('rgba(255,255,255,1)', 'rgba(220,145,55,0.55)', 'rgba(220,145,55,0)'),
        color: 0xd9923b,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
      })
    );
    this.reactiveGroup.add(this.acidParticles);

    this.shockRing = new THREE.Mesh(
      new THREE.RingGeometry(1.1, 1.38, 64),
      new THREE.MeshBasicMaterial({ color: 0x10b981, side: THREE.DoubleSide, transparent: true, opacity: 0 })
    );
    this.reactiveGroup.add(this.shockRing);

    this.reactiveGroup.position.set(0.15, -0.45, -3.2);
    this.reactiveGroup.visible = false;
    this.scene.add(this.reactiveGroup);
  }

  // Chuyển đổi tức thời toàn bộ ánh sáng, gốm sứ & thẻ 3D giữa Sáng (Sunlit Café) & Tối (Espresso Roast)
  setTheme(theme) {
    this.theme = theme;
    const isLight = theme === 'light';

    this.scene.fog.color.setHex(isLight ? 0xf6efe5 : 0x140d09);
    this.scene.fog.density = isLight ? 0.018 : 0.03;

    this.ambientLight.intensity = isLight ? 1.15 : 0.72;
    this.keyLight.intensity = isLight ? 2.45 : 2.8;
    this.renderer.toneMappingExposure = isLight ? 1.1 : 1.24;

    // Tách sứ ngà bóng (Light) vs gốm nâu-đen sang trọng (Dark)
    this.ceramicMat.color.setHex(isLight ? 0xfdf8f0 : 0x261a14);
    this.ceramicMat.roughness = isLight ? 0.13 : 0.2;
    this.ceramicMat.metalness = isLight ? 0.04 : 0.18;

    this.steamUniforms.uColor.value.setHex(isLight ? 0xc88d52 : 0xf6d7b0);
    this.steamUniforms.uOpacity.value = isLight ? 0.22 : 0.26;
    this.steamMat.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
    this.steamMat.needsUpdate = true;

    this.dustMat.color.setHex(isLight ? 0xcf8736 : 0xf5c886);
    this.dustMat.opacity = isLight ? 0.55 : 0.65;
    this.dustMat.blending = isLight ? THREE.NormalBlending : THREE.AdditiveBlending;
    this.dustMat.needsUpdate = true;

    this.ringMats.forEach((m, i) => {
      m.color.setHex(isLight ? 0xc28038 : 0xe8b97e);
      m.opacity = isLight ? [0.25, 0.17, 0.11][i] : [0.22, 0.14, 0.09][i];
    });

    this.chartBaseMat.color.setHex(isLight ? 0xf2e6d6 : 0x1f1611);

    // Cập nhật texture & viền 8 bảng 3D cho khớp theme
    this.tableNodes.forEach((group) => {
      const ud = group.userData;
      const newTex = createTableCardTexture(ud.meta, { theme, maxAnisotropy: this.maxAnisotropy });
      ud.faceMat.map?.dispose();
      ud.faceMat.map = newTex;
      ud.faceMat.needsUpdate = true;
      ud.sideMat.color.setHex(isLight ? 0xc29568 : 0x2c1d15);
      const acc = ud.meta.type === 'junction' ? (isLight ? 0x0284c7 : 0x38bdf8) : isLight ? 0xb86b28 : 0xf0b875;
      ud.edgeMat.color.setHex(acc);
    });

    this.fkLabelSprites.forEach((sp) => {
      const newTex = createCardinalityTexture(sp.userData.label, theme);
      sp.material.map?.dispose();
      sp.material.map = newTex;
      sp.material.needsUpdate = true;
    });

    this.eerNodes.forEach((grp) => {
      const ud = grp.userData;
      const newTex = createTableCardTexture(ud.spec, {
        isChild: ud.spec.isChild,
        accentHex: ud.spec.color,
        theme,
        maxAnisotropy: this.maxAnisotropy,
      });
      ud.faceMat.map?.dispose();
      ud.faceMat.map = newTex;
      ud.faceMat.needsUpdate = true;
      ud.sideMat.color.setHex(isLight ? 0xc29568 : 0x2c1d15);
    });

    if (this.eerPp1FaceMat) {
      this.eerPp1FaceMat.map?.dispose();
      this.eerPp1FaceMat.map = createPp1UnifiedTexture(theme, this.maxAnisotropy);
      this.eerPp1FaceMat.needsUpdate = true;
    }

    if (this.eerDSprite) {
      this.eerDSprite.material.map?.dispose();
      this.eerDSprite.material.map = createDisjointBadgeTexture(theme);
      this.eerDSprite.material.needsUpdate = true;
    }

    this.eerLabelSprites.forEach((sp) => {
      sp.material.map?.dispose();
      sp.material.map = createCardinalityTexture(sp.userData.label, theme, sp.userData.opts);
      sp.material.needsUpdate = true;
    });

    this._updateSchemaHighlights();
  }

  _computeResponsiveFraming(world) {
    const w = Math.max(320, window.innerWidth);
    const h = Math.max(320, window.innerHeight);
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const openH = Math.max(300, h - 118);

    if (world === 'hero') {
      const panelW = this.interactiveMode ? 0 : Math.min(760, w * 0.52) + 24;
      const openW = Math.max(340, w - panelW);
      const ratio = this.interactiveMode ? 0 : Math.max(-0.275, -panelW / (2 * w));
      const zW = (5.4 * h) / (2 * tanHalfFov * 0.9 * openW);
      const zH = (4.4 * h) / (2 * tanHalfFov * 0.8 * openH);
      const dist = Math.max(6.6, zW, zH);
      return {
        pos: new THREE.Vector3(0, dist * 0.38, dist * 0.93),
        look: new THREE.Vector3(0, 0.05, 0),
        ratio,
      };
    }

    if (world === 'schema') {
      const panelW = this.interactiveMode ? 0 : Math.max(420, Math.min(465, w * 0.35)) + 24;
      const openW = Math.max(340, w - panelW);
      const ratio = this.interactiveMode ? 0 : -panelW / (2 * w);
      const zW = (10.65 * h) / (2 * tanHalfFov * 0.88 * openW);
      const zH = (6.95 * h) / (2 * tanHalfFov * 0.8 * openH);
      const z = Math.max(10.8, zW, zH);
      return {
        pos: new THREE.Vector3(0, 0.0, z),
        look: new THREE.Vector3(0, 0.0, 0),
        ratio,
      };
    }

    if (world === 'eer') {
      const panelW = this.interactiveMode ? 0 : Math.max(470, Math.min(525, w * 0.385)) + 24;
      const openW = Math.max(340, w - panelW);
      const ratio = this.interactiveMode ? 0 : -panelW / (2 * w);
      const zW = (8.2 * h) / (2 * tanHalfFov * 0.88 * openW);
      const zH = (6.15 * h) / (2 * tanHalfFov * 0.8 * openH);
      const z = Math.max(9.2, zW, zH);
      return {
        pos: new THREE.Vector3(0, 0.05, z),
        look: new THREE.Vector3(0, 0.0, 0),
        ratio,
      };
    }

    return null;
  }

  _applyResponsiveFraming(world = this.currentWorld) {
    const framing = this._computeResponsiveFraming(world);
    if (!framing) return false;
    this.camTargetPos.copy(framing.pos);
    this.camTargetLook.copy(framing.look);
    this.targetViewOffsetRatio = framing.ratio;
    return true;
  }

  _applyCameraViewOffset() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (Math.abs(this.viewOffsetRatio) < 0.0005) {
      this.camera.clearViewOffset();
    } else {
      this.camera.setViewOffset(w, h, this.viewOffsetRatio * w, 0, w, h);
    }
    this.camera.updateProjectionMatrix();
  }

  resetCameraView() {
    this.userControlled = false;
    this.isTransitioning = true;
  }

  setWorld(world) {
    this.currentWorld = world;
    this.userControlled = false;
    this.isTransitioning = true;

    this.heroGroup.visible = world === 'hero' || world === 'domain' || world === 'outro';
    this.schemaGroup.visible = world === 'schema';
    this.eerStageGroup.visible = world === 'eer';
    this.chartGroup.visible = world === 'data' || world === 'chart_q1_5' || world === 'chart_q6_10';
    this.reactiveGroup.visible = world === 'trigger' || world === 'acid';
    // Ẩn vòng astrolabe chéo khi đang xem sơ đồ ERD / EER 3D để không cắt qua thẻ bảng
    this.ringsGroup.visible = world !== 'schema' && world !== 'eer';

    if (world === 'hero') {
      // Đặt tách ở đúng gốc (0, -0.15, 0) & căn khung tự động theo mọi tỉ lệ màn hình (4:3, 16:10, 16:9)
      this.cupAssembly.position.set(0, -0.15, 0);
      this.cupAssembly.scale.setScalar(1.24);
      this._applyResponsiveFraming('hero');
    } else if (world === 'domain') {
      this.cupAssembly.position.set(3.8, -0.5, -2.5);
      this.cupAssembly.scale.setScalar(0.84);
      this.camTargetPos.set(-0.5, 1.8, 9.2);
      this.camTargetLook.set(0.6, 0.0, -1.0);
      this.targetViewOffsetRatio = 0;
    } else if (world === 'ambient') {
      this.camTargetPos.set(0.0, 0.6, 10.0);
      this.camTargetLook.set(0.0, 0.0, 0.0);
      this.targetViewOffsetRatio = 0;
    } else if (world === 'schema') {
      // Sơ đồ 8 bảng 3D phóng to cân xứng & tự căn khít vùng trống bên phải trên mọi màn hình
      this._applyResponsiveFraming('schema');
    } else if (world === 'eer') {
      // Sân khấu EER 3D phóng to cân xứng & tự căn khít vùng trống bên phải trên mọi màn hình
      this._applyResponsiveFraming('eer');
    } else if (world === 'data') {
      this.camTargetPos.set(0.4, 1.7, 8.8);
      this.camTargetLook.set(0.8, -0.1, -1.2);
      this.targetViewOffsetRatio = 0;
      this.setChartData([
        { value: 4, max: 65, color: 0xd98a3c },
        { value: 14, max: 65, color: 0xd98a3c },
        { value: 12, max: 65, color: 0x059669 },
        { value: 39, max: 65, color: 0x0284c7 },
        { value: 8, max: 65, color: 0xd98a3c },
        { value: 6, max: 65, color: 0xd97706 },
        { value: 28, max: 65, color: 0xd98a3c },
        { value: 61, max: 65, color: 0x0284c7 },
      ]);
    } else if (world === 'chart_q1_5') {
      this.camTargetPos.set(0.3, 1.6, 8.6);
      this.camTargetLook.set(0.7, -0.1, -1.4);
      this.targetViewOffsetRatio = 0;
      this.setChartData([
        { value: 1016, max: 3800, color: 0xd48b3c },
        { value: 1757, max: 3800, color: 0xe29f4e },
        { value: 3628, max: 3800, color: 0xf59e0b },
        { value: 912, max: 3800, color: 0xb86b28 },
      ]);
    } else if (world === 'chart_q6_10') {
      this.camTargetPos.set(0.3, 1.6, 8.6);
      this.camTargetLook.set(0.7, -0.1, -1.4);
      this.targetViewOffsetRatio = 0;
      this.setChartData([
        { value: 2300, max: 2600, color: 0x0284c7 },
        { value: 1850, max: 2600, color: 0xd98a3c },
        { value: 1520, max: 2600, color: 0xd98a3c },
        { value: 940, max: 2600, color: 0x059669 },
        { value: 703, max: 2600, color: 0x059669 },
        { value: 60, max: 2600, color: 0xdc2626 },
      ]);
    } else if (world === 'trigger' || world === 'acid') {
      this.camTargetPos.set(0.0, 0.5, 8.2);
      this.camTargetLook.set(0.15, 0.1, -1.8);
      this.targetViewOffsetRatio = 0;
      this.setAcidVisual('idle');
    } else if (world === 'outro') {
      this.cupAssembly.position.set(2.4, -0.35, -1.2);
      this.cupAssembly.scale.setScalar(1.02);
      this.camTargetPos.set(0.6, 2.2, 8.2);
      this.camTargetLook.set(0.6, -0.1, -0.5);
      this.targetViewOffsetRatio = 0;
    }
  }

  setChartData(items = []) {
    const count = Math.min(items.length, this.chartBars.length);
    const spacing = count > 8 ? 0.62 : count > 5 ? 0.78 : 1.05;
    const totalW = (count - 1) * spacing;

    this.chartBars.forEach((bar, i) => {
      if (i < count) {
        const it = items[i];
        const ratio = Math.max(0.06, Math.min(1, (it.value || 0) / (it.max || 1)));
        bar.visible = true;
        bar.userData.active = true;
        bar.userData.targetH = 0.24 + ratio * 3.5;
        bar.userData.targetColor.setHex(it.color || 0xd48b3c);
        bar.position.x = -totalW / 2 + i * spacing;
        bar.position.z = Math.sin(i * 0.6) * 0.45;
      } else {
        bar.visible = false;
        bar.userData.active = false;
      }
    });
  }

  setInteractiveMode(enabled) {
    this.interactiveMode = enabled;
    // OrbitControls luôn bật; cập nhật lại khung chiếu (chính giữa toàn màn hình khi ẩn chữ, chính giữa vùng trống khi mở nội dung)
    this.controls.enabled = true;
    this._applyResponsiveFraming(this.currentWorld);
    this.resetCameraView();
  }

  selectTable(tableName) {
    this.selectedTable = tableName;
    this._updateSchemaHighlights();
  }

  _updateSchemaHighlights() {
    const active = this.selectedTable || this.hoveredTable;
    const connected = new Set();
    if (active) {
      connected.add(active);
      FK_EDGES.forEach((e) => {
        if (e.from === active || e.to === active) {
          connected.add(e.from);
          connected.add(e.to);
        }
      });
    }

    // Giữ opacity = 1.0 trên tất cả 8 thẻ bảng để MỌI CHỮ luôn sắc nét tuyệt đối!
    this.tableNodes.forEach((group, name) => {
      const isTarget = name === active;
      const isConnected = !active || connected.has(name);
      group.userData.targetScale = isTarget ? 1.07 : isConnected ? 1.0 : 0.98;
      group.userData.targetZ = isTarget ? 0.28 : 0;
      group.userData.faceMat.opacity = 1.0;
      group.userData.faceMat.transparent = false;
      group.userData.edgeMat.opacity = isTarget ? 1.0 : isConnected ? 0.92 : 0.45;
    });

    this.fkEdgesMeshes.forEach((tube) => {
      const isLit = !active || tube.userData.from === active || tube.userData.to === active;
      tube.material.opacity = isLit ? (active ? 0.96 : 0.68) : 0.32;
      tube.material.color.setHex(isLit && active ? 0xc26919 : 0xb4631e);
    });

    this.fkLabelSprites.forEach((sp) => {
      const isLit = !active || sp.userData.from === active || sp.userData.to === active;
      sp.material.opacity = isLit ? 1.0 : 0.62;
    });
  }

  // Điều khiển hoạt ảnh biến hình 3D trên Slide 05: 'eer' | 'pp1' | 'pp2'
  setEerMode(mode) {
    this.eerMode = mode;
    this.eerConnectorGroup.visible = mode === 'eer';
    this.eerPp2Group.visible = mode === 'pp2';
    if (mode === 'pp1') {
      this.eerPp1Group.visible = true;
    }

    this.eerNodes.forEach((grp, id) => {
      const ud = grp.userData;
      if (mode === 'pp1') {
        ud.targetPos.set(0, 0.05, 0);
        ud.targetScale = 0.001;
      } else if (mode === 'pp2') {
        ud.targetPos.copy(ud.spec.posPp2);
        ud.targetScale = id === this.selectedEerNode ? 1.07 : 1.0;
      } else {
        ud.targetPos.copy(ud.spec.posEer);
        ud.targetScale = id === this.selectedEerNode ? 1.07 : 1.0;
      }
    });
  }

  selectEerNode(nodeId) {
    this.selectedEerNode = nodeId;
    if (this.eerMode !== 'pp1') {
      this.eerNodes.forEach((grp, id) => {
        const active = id === (this.hoveredEerNode || this.selectedEerNode);
        grp.userData.targetScale = active ? 1.07 : 0.98;
      });
    }
  }

  triggerStockEffect(status) {
    this.triggerFlash = { type: status, energy: 1.0 };
    this.shockRing.scale.setScalar(1.0);
    this.shockRing.material.color.setHex(status === 'ok' ? 0x059669 : 0xdc2626);
    this.shockRing.material.opacity = 0.95;
    if (status === 'error') {
      this.cameraShake = 0.4;
      this.coreMesh.material.color.setHex(0xef4444);
      this.coreMesh.material.emissive.setHex(0x991b1b);
    } else {
      this.coreMesh.material.color.setHex(0x10b981);
      this.coreMesh.material.emissive.setHex(0x065f46);
    }
  }

  setAcidVisual(state) {
    this.acidState = state;
    if (state === 'idle') {
      this.coreMesh.material.color.setHex(0xe3a857);
      this.coreMesh.material.emissive.setHex(0x995816);
      this.acidParticles.material.color.setHex(0xd9923b);
    } else if (state === 'begin') {
      this.coreMesh.material.color.setHex(0xf59e0b);
      this.coreMesh.material.emissive.setHex(0xb45309);
      this.acidParticles.material.color.setHex(0xf59e0b);
    } else if (state === 'rollback') {
      this.coreMesh.material.color.setHex(0xef4444);
      this.coreMesh.material.emissive.setHex(0x991b1b);
      this.acidParticles.material.color.setHex(0xef4444);
      this.triggerStockEffect('error');
    } else if (state === 'commit') {
      this.coreMesh.material.color.setHex(0x10b981);
      this.coreMesh.material.emissive.setHex(0x065f46);
      this.acidParticles.material.color.setHex(0x10b981);
      this.triggerStockEffect('ok');
    }
  }

  _bindEvents() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      if (this._applyResponsiveFraming(this.currentWorld) && !this.userControlled) {
        this.isTransitioning = true;
      }
      this._applyCameraViewOffset();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    this.canvas.addEventListener('pointerdown', (e) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
    });

    // Nhấp đúp lên vùng 3D để đưa camera trở về góc nhìn chuẩn
    this.canvas.addEventListener('dblclick', () => {
      this.resetCameraView();
    });

    window.addEventListener('pointermove', (e) => {
      this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;

      if (e.target !== this.canvas) return;

      if (this.schemaGroup.visible) {
        this.raycaster.setFromCamera(this.pointer, this.camera);
        const hits = this.raycaster.intersectObjects(this.tableMeshesForRay, false);
        const hitName = hits.length ? hits[0].object.userData.tableName : null;
        if (hitName !== this.hoveredTable) {
          this.hoveredTable = hitName;
          this.canvas.style.cursor = hitName ? 'pointer' : 'grab';
          this._updateSchemaHighlights();
        }
      } else if (this.eerStageGroup.visible && this.eerMode !== 'pp1') {
        this.raycaster.setFromCamera(this.pointer, this.camera);
        const hits = this.raycaster.intersectObjects(this.eerMeshesForRay, false);
        const hitId = hits.length ? hits[0].object.userData.eerId : null;
        if (hitId !== this.hoveredEerNode) {
          this.hoveredEerNode = hitId;
          this.canvas.style.cursor = hitId ? 'pointer' : 'grab';
          this.selectEerNode(this.selectedEerNode);
        }
      } else {
        this.canvas.style.cursor = 'grab';
      }
    });

    this.canvas.addEventListener('click', (e) => {
      // Không chọn nhầm bảng khi người dùng vừa kéo chuột xoay mô hình 3D
      const moved = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);
      if (moved > 6) return;

      this.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      this.pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);

      if (this.schemaGroup.visible) {
        const hits = this.raycaster.intersectObjects(this.tableMeshesForRay, false);
        if (hits.length) {
          const name = hits[0].object.userData.tableName;
          this.selectTable(name);
          this.onTableSelect(name);
        }
      } else if (this.eerStageGroup.visible && this.eerMode !== 'pp1') {
        const hits = this.raycaster.intersectObjects(this.eerMeshesForRay, false);
        if (hits.length) {
          const id = hits[0].object.userData.eerId;
          this.selectEerNode(id);
          this.onEerSelect(id);
        }
      }
    });
  }

  _animate() {
    requestAnimationFrame(() => this._animate());
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const t = this.clock.getElapsedTime();

    this.dustPoints.rotation.y = t * 0.025;
    this.dustPoints.position.y = Math.sin(t * 0.35) * 0.25;
    this.ringsGroup.children.forEach((r, idx) => {
      r.rotation.z += dt * (0.04 + idx * 0.015) * (idx % 2 === 0 ? 1 : -1);
    });

    if (this.heroGroup.visible) {
      this.cremaUniforms.uTime.value = t;
      this.steamUniforms.uTime.value = t;
      this.cupAssembly.rotation.y = Math.sin(t * 0.32) * 0.28 + t * 0.08;
      const heroBaseY =
        this.currentWorld === 'hero' ? -0.15 : this.currentWorld === 'domain' ? -0.55 : -0.35;
      this.cupAssembly.position.y = heroBaseY + Math.sin(t * 0.9) * 0.085;

      this.beans.forEach((b) => {
        const d = b.userData;
        const a = d.angle + t * d.speed;
        b.position.set(
          Math.cos(a) * d.radius,
          d.yBase + Math.sin(t * 1.1 + d.angle) * d.bobAmp,
          Math.sin(a) * d.radius
        );
        b.rotation.x += d.rotSpeed.x * dt;
        b.rotation.y += d.rotSpeed.y * dt;
        b.rotation.z += d.rotSpeed.z * dt;
      });
    }

    if (this.schemaGroup.visible) {
      const syncDrift = Math.sin(t * 0.9) * 0.025;
      this.tableNodes.forEach((group) => {
        const ud = group.userData;
        group.position.y = ud.baseY + syncDrift;
        group.position.z = THREE.MathUtils.lerp(group.position.z, ud.targetZ || 0, 0.12);
        const ts = ud.targetScale || 1.0;
        group.scale.lerp(new THREE.Vector3(ts, ts, ts), 0.12);
      });

      this.fkPulses.forEach((p) => {
        p.t = (p.t + dt * p.speed) % 1;
        p.orb.position.copy(p.curve.getPoint(p.t));
      });
    }

    if (this.eerStageGroup.visible) {
      const drift = Math.sin(t * 0.95) * 0.03;
      this.eerNodes.forEach((grp) => {
        const ud = grp.userData;
        grp.position.lerp(new THREE.Vector3(ud.targetPos.x, ud.targetPos.y + drift, ud.targetPos.z), 0.1);
        const s = ud.targetScale;
        grp.scale.lerp(new THREE.Vector3(s, s, s), 0.1);
      });

      const pp1Target = this.eerMode === 'pp1' ? 1.0 : 0.001;
      this.eerPp1Group.scale.lerp(new THREE.Vector3(pp1Target, pp1Target, pp1Target), 0.1);
      if (this.eerMode !== 'pp1' && this.eerPp1Group.scale.x < 0.02) {
        this.eerPp1Group.visible = false;
      }

      this.eerHubRing.rotation.z += dt * 0.6;
      this.eerHubRing.rotation.x = Math.sin(t * 0.7) * 0.38;
      this.eerHubRing2.rotation.y -= dt * 0.55;
      this.eerHubRing2.rotation.x = Math.cos(t * 0.6) * 0.45;

      this.eerPulses.forEach((p) => {
        p.t = (p.t + dt * p.speed) % 1;
        p.orb.position.copy(p.curve.getPoint(p.t));
      });
    }

    if (this.chartGroup.visible) {
      this.chartGroup.rotation.y = Math.sin(t * 0.25) * 0.22 - 0.18;
      this.chartBars.forEach((bar) => {
        if (!bar.userData.active) return;
        const curH = bar.scale.y;
        const nextH = THREE.MathUtils.lerp(curH, bar.userData.targetH, 0.08);
        bar.scale.y = nextH;
        bar.position.y = -1.78 + nextH / 2;
        bar.material.color.lerp(bar.userData.targetColor, 0.08);
      });
    }

    if (this.reactiveGroup.visible) {
      const dir = this.acidState === 'rollback' ? -3.2 : this.acidState === 'begin' ? 1.8 : 0.7;
      this.coreMesh.rotation.y += dt * 0.7 * dir;
      this.coreMesh.rotation.x += dt * 0.35 * dir;
      this.coreWire.rotation.y -= dt * 0.45 * dir;
      this.acidParticles.rotation.y += dt * 0.9 * dir;

      this.gyroRings.forEach((ring, i) => {
        if (this.acidState === 'commit') {
          ring.rotation.x = THREE.MathUtils.lerp(ring.rotation.x, i * 0.52, 0.05);
          ring.rotation.y += dt * (0.4 + i * 0.15);
        } else {
          ring.rotation.x += dt * (0.42 + i * 0.18) * (i % 2 === 0 ? 1 : -1) * Math.sign(dir);
          ring.rotation.y += dt * (0.3 + i * 0.14) * Math.sign(dir);
        }
      });

      if (this.triggerFlash.energy > 0.01) {
        this.triggerFlash.energy = Math.max(0, this.triggerFlash.energy - dt * 1.15);
        const s = 1.0 + (1.0 - this.triggerFlash.energy) * 4.5;
        this.shockRing.scale.setScalar(s);
        this.shockRing.material.opacity = this.triggerFlash.energy * 0.85;
      } else {
        this.shockRing.material.opacity = 0;
      }
    }

    // Mượt hóa offset khung chiếu (chính giữa vùng trống khi mở nội dung, chính giữa toàn màn hình khi ẩn chữ)
    const desiredOffset = this.interactiveMode ? 0 : this.targetViewOffsetRatio;
    if (Math.abs(this.viewOffsetRatio - desiredOffset) > 0.0004) {
      this.viewOffsetRatio = THREE.MathUtils.lerp(this.viewOffsetRatio, desiredOffset, 0.1);
      this._applyCameraViewOffset();
    }

    // Điều khiển camera kết hợp thông minh: chuyển slide tự động mượt mà, người dùng kéo/zoom lúc nào cũng ăn ngay!
    if (this.isTransitioning && !this.userControlled) {
      const desired = this.camTargetPos.clone();
      if (this.cameraShake > 0.005) {
        desired.x += (Math.random() - 0.5) * this.cameraShake;
        desired.y += (Math.random() - 0.5) * this.cameraShake;
        this.cameraShake *= 0.88;
      }
      this.camera.position.lerp(desired, 0.11);
      this.currentLook.lerp(this.camTargetLook, 0.11);
      this.controls.target.copy(this.currentLook);
      this.controls.update();

      if (this.camera.position.distanceTo(this.camTargetPos) < 0.05 && this.cameraShake <= 0.005) {
        this.isTransitioning = false;
      }
    } else {
      if (this.cameraShake > 0.005) {
        this.camera.position.x += (Math.random() - 0.5) * this.cameraShake;
        this.camera.position.y += (Math.random() - 0.5) * this.cameraShake;
        this.cameraShake *= 0.88;
      }
      this.controls.update();
    }

    this.renderer.render(this.scene, this.camera);
  }
}
