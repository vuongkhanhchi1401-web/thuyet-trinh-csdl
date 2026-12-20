import './styles/fonts.css';
import './styles/main.css';
import { CoffeeScene } from './scene/CoffeeScene.js';
import { SLIDE_META } from './data/schemaMeta.js';
import { renderSlideContent, get3DChartForQuery } from './slides/slidesRenderer.js';

// Trạng thái toàn cục của bài thuyết trình
const state = {
  slide: 0,
  theme: 'light',
  mode3D: false,
  notesOpen: false,
  selectedTable: 'DOUONG',
  eerMode: 'eer',
  eerTab: 'detail',
  selectedEerNode: 'NHANVIEN',
  nfIndex: 0,
  dataTab: 'VIEW',
  q15Index: 0,
  q610Index: 5,
  spMonth: 11,
  spPayCase: 'HD26',
  acidMode: 'idle',
  raIndex: 0,
  triggerState: createInitialTriggerState(),
};

function createInitialTriggerState() {
  return {
    step: 'initial',
    nl01: 2500,
    nl02: 3000,
    nl06: 70,
    hd27Items: [{ MaDU: 'DU01', TenDU: 'Cà phê đen đá', SoLuong: 2, DonGia: 29000 }],
    log: 'Sẵn sàng kiểm thử Trigger AFTER INSERT trên CT_HOADON (Hóa đơn HD27). Chọn Case 1 hoặc Case 2 để chạy trực tiếp.',
    tone: 'neutral',
  };
}

// DOM Refs
const canvas = document.getElementById('webgl-canvas');
const stage = document.getElementById('slide-stage');
const hudChapter = document.getElementById('hud-chapter');
const speakerName = document.getElementById('speaker-name');
const speakerDot = document.getElementById('speaker-dot');
const progressFill = document.getElementById('progress-fill');
const slideCounter = document.getElementById('slide-counter');
const slideDots = document.getElementById('slide-dots');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnTheme = document.getElementById('btn-theme');
const themeLabel = document.getElementById('theme-label');
const btn3D = document.getElementById('btn-3d-mode');
const btnExit3D = document.getElementById('btn-exit-3d');
const orbitBanner = document.getElementById('orbit-banner');
const btnNotes = document.getElementById('btn-notes');
const notesDrawer = document.getElementById('notes-drawer');
const notesBody = document.getElementById('notes-body');
const notesSpeakerLabel = document.getElementById('notes-speaker-label');
const btnCloseNotes = document.getElementById('btn-close-notes');
const btnGrid = document.getElementById('btn-grid');
const gridModal = document.getElementById('grid-modal');
const overviewGrid = document.getElementById('overview-grid');
const btnCloseGrid = document.getElementById('btn-close-grid');
const btnFullscreen = document.getElementById('btn-fullscreen');
const lightboxModal = document.getElementById('lightbox-modal');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const btnCloseLightbox = document.getElementById('btn-close-lightbox');

// Khởi tạo Three.js 3D Scene (mặc định giao diện Sáng hiện đại Sunlit Café)
const coffeeScene = new CoffeeScene(canvas, {
  initialTheme: state.theme,
  onTableSelect(tableName) {
    state.selectedTable = tableName;
    if (state.slide === 3) {
      rerenderSlideBodyOnly();
    }
  },
  onEerSelect(eerId) {
    state.selectedEerNode = eerId;
    state.eerTab = 'detail';
    if (state.slide === 4) {
      rerenderSlideBodyOnly();
    }
  },
});

function setTheme(theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  themeLabel.textContent = theme === 'light' ? 'Nền sáng' : 'Nền tối';
  coffeeScene.setTheme(theme);
}

// Xây thanh chấm điều hướng slide & mục lục Overview Grid
function buildNavigationShell() {
  slideDots.innerHTML = SLIDE_META.map(
    (s) =>
      `<button class="dot-btn" data-goto="${s.index}" title="${String(s.index + 1).padStart(2, '0')}. ${s.title}"></button>`
  ).join('');

  overviewGrid.innerHTML = SLIDE_META.map(
    (s) => `
    <button class="ov-card" data-goto="${s.index}">
      <div class="ov-top">
        <span>SLIDE ${String(s.index + 1).padStart(2, '0')}</span>
        <span>${s.chapter}</span>
      </div>
      <div class="ov-title">${s.title}</div>
      <div class="ov-speaker">${s.speaker}</div>
    </button>
  `
  ).join('');
}

function goToSlide(index) {
  const clamped = Math.max(0, Math.min(SLIDE_META.length - 1, index));
  state.slide = clamped;
  const meta = SLIDE_META[clamped];

  // Cập nhật HUD
  hudChapter.textContent = meta.chapter;
  speakerName.textContent = meta.speaker;
  speakerDot.style.background = meta.speakerColor;
  speakerDot.style.boxShadow = `0 0 10px ${meta.speakerColor}`;

  const pct = ((clamped + 1) / SLIDE_META.length) * 100;
  progressFill.style.width = `${pct}%`;
  slideCounter.textContent = `${String(clamped + 1).padStart(2, '0')} / ${String(SLIDE_META.length).padStart(2, '0')}`;

  btnPrev.disabled = clamped === 0;
  btnNext.disabled = clamped === SLIDE_META.length - 1;

  slideDots.querySelectorAll('.dot-btn').forEach((d, i) => d.classList.toggle('active', i === clamped));
  overviewGrid.querySelectorAll('.ov-card').forEach((c, i) => c.classList.toggle('active', i === clamped));

  // Cập nhật Ghi chú thuyết trình
  notesSpeakerLabel.textContent = `${meta.speaker} · Slide ${clamped + 1}`;
  notesBody.textContent = meta.notes;

  // Cập nhật Three.js World
  coffeeScene.setWorld(meta.world);
  if (clamped === 3) {
    coffeeScene.selectTable(state.selectedTable);
  } else {
    coffeeScene.selectTable(null);
  }
  if (clamped === 4) {
    coffeeScene.setEerMode(state.eerMode);
    coffeeScene.selectEerNode(state.selectedEerNode);
  }
  if (clamped === 7) {
    coffeeScene.setChartData(get3DChartForQuery(state.q15Index));
  } else if (clamped === 8) {
    coffeeScene.setChartData(get3DChartForQuery(state.q610Index));
  } else if (clamped === 11) {
    coffeeScene.setAcidVisual(state.acidMode);
  }

  // Render Slide
  stage.innerHTML = `<div class="slide-inner">${renderSlideContent(clamped, state)}</div>`;
}

function rerenderSlideBodyOnly() {
  const inner = stage.querySelector('.slide-inner');
  if (!inner) return;
  inner.style.animation = 'none';
  inner.innerHTML = renderSlideContent(state.slide, state);
}

function set3DMode(enabled) {
  state.mode3D = enabled;
  document.body.classList.toggle('mode-3d', enabled);
  btn3D.classList.toggle('active', enabled);
  orbitBanner.hidden = !enabled;
  coffeeScene.setInteractiveMode(enabled);
}

function toggleNotes(force) {
  state.notesOpen = force !== undefined ? force : !state.notesOpen;
  notesDrawer.hidden = !state.notesOpen;
  btnNotes.classList.toggle('active', state.notesOpen);
}

function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxCaption.textContent = caption || 'Hình minh họa báo cáo';
  lightboxModal.hidden = false;
}

function closeAllModals() {
  gridModal.hidden = true;
  lightboxModal.hidden = true;
}

// Xử lý toàn bộ tương tác bên trong các Slide (Event Delegation)
stage.addEventListener('click', (e) => {
  const target = e.target.closest('button, [data-lightbox]');
  if (!target) return;

  // Lightbox ảnh SSMS / ERD / EER
  if (target.dataset.lightbox) {
    openLightbox(target.dataset.lightbox, target.dataset.caption);
    return;
  }

  // Các action điều hướng
  if (target.dataset.action === 'next-slide') {
    goToSlide(state.slide + 1);
    return;
  }
  if (target.dataset.action === 'goto-0') {
    goToSlide(0);
    return;
  }
  if (target.dataset.action === 'toggle-3d') {
    set3DMode(!state.mode3D);
    return;
  }
  if (target.dataset.action === 'open-grid') {
    gridModal.hidden = false;
    return;
  }

  // Slide 04: Chọn bảng 3D
  if (target.dataset.selectTable) {
    state.selectedTable = target.dataset.selectTable;
    coffeeScene.selectTable(state.selectedTable);
    rerenderSlideBodyOnly();
    return;
  }

  // Slide 05: Chế độ 3D EER (EER / PP1 / PP2), sub-tab & chọn nút 3D
  if (target.dataset.eerMode) {
    state.eerMode = target.dataset.eerMode;
    coffeeScene.setEerMode(state.eerMode);
    rerenderSlideBodyOnly();
    return;
  }
  if (target.dataset.eerTab) {
    state.eerTab = target.dataset.eerTab;
    rerenderSlideBodyOnly();
    return;
  }
  if (target.dataset.selectEer) {
    state.selectedEerNode = target.dataset.selectEer;
    coffeeScene.selectEerNode(state.selectedEerNode);
    rerenderSlideBodyOnly();
    return;
  }

  // Slide 06: Tab chứng minh 3NF
  if (target.dataset.nfTab !== undefined) {
    state.nfIndex = Number(target.dataset.nfTab);
    rerenderSlideBodyOnly();
    return;
  }

  // Slide 07: Tab soi dữ liệu 8 bảng / View
  if (target.dataset.dataTab) {
    state.dataTab = target.dataset.dataTab;
    rerenderSlideBodyOnly();
    return;
  }

  // Slide 08 & 09: Tab 10 câu truy vấn SQL
  if (target.dataset.selectQuery !== undefined) {
    const qIdx = Number(target.dataset.selectQuery);
    if (state.slide === 7) state.q15Index = qIdx;
    if (state.slide === 8) state.q610Index = qIdx;
    coffeeScene.setChartData(get3DChartForQuery(qIdx));
    rerenderSlideBodyOnly();
    return;
  }

  // Slide 10: Live Trigger Simulator
  if (target.dataset.triggerSim) {
    const action = target.dataset.triggerSim;
    if (action === 'reset') {
      state.triggerState = createInitialTriggerState();
      coffeeScene.setAcidVisual('idle');
    } else if (action === 'case1') {
      state.triggerState = {
        step: 'case1',
        nl01: 2450,
        nl02: 2940,
        nl06: 70,
        hd27Items: [
          { MaDU: 'DU01', TenDU: 'Cà phê đen đá', SoLuong: 2, DonGia: 29000 },
          { MaDU: 'DU02', TenDU: 'Cà phê sữa đá', SoLuong: 2, DonGia: 35000 },
        ],
        log: 'Thành công — Thêm 2 ly DU02 vào HD27: Trigger tự động trừ 2 × 25g NL01 (2.500 → 2.450g) và 2 × 30ml NL02 (3.000 → 2.940ml). Khớp Hình 15 báo cáo.',
        tone: 'ok',
      };
      coffeeScene.triggerStockEffect('ok');
    } else if (action === 'case2') {
      // Giữ nguyên tồn kho hiện tại và CT_HOADON (rollback tự động!)
      const prev = state.triggerState;
      state.triggerState = {
        ...prev,
        step: 'case2',
        log: "Lỗi Msg 547, Level 16: The UPDATE statement conflicted with CHECK constraint 'CK_NGUYENLIEU_LuongTon'. 3 ly DU05 cần 90ml Siro đào (NL06) nhưng kho chỉ còn 70ml (70 - 90 = -20 < 0) → Toàn bộ lệnh INSERT bị hủy, kho và CT_HOADON giữ nguyên.",
        tone: 'error',
      };
      coffeeScene.triggerStockEffect('error');
    }
    rerenderSlideBodyOnly();
    return;
  }

  // Slide 11: Stored Procedures
  if (target.dataset.spMonth) {
    state.spMonth = Number(target.dataset.spMonth);
    rerenderSlideBodyOnly();
    return;
  }
  if (target.dataset.spPay) {
    state.spPayCase = target.dataset.spPay;
    rerenderSlideBodyOnly();
    return;
  }

  // Slide 12: Live ACID Simulator
  if (target.dataset.acidStep) {
    state.acidMode = target.dataset.acidStep;
    coffeeScene.setAcidVisual(state.acidMode);
    rerenderSlideBodyOnly();
    return;
  }

  // Slide 13: Đại số quan hệ
  if (target.dataset.raTab !== undefined) {
    state.raIndex = Number(target.dataset.raTab);
    rerenderSlideBodyOnly();
  }
});

// Điều hướng toàn cục
btnPrev.addEventListener('click', () => goToSlide(state.slide - 1));
btnNext.addEventListener('click', () => goToSlide(state.slide + 1));
btnTheme.addEventListener('click', () => setTheme(state.theme === 'light' ? 'dark' : 'light'));
btn3D.addEventListener('click', () => set3DMode(!state.mode3D));
btnExit3D.addEventListener('click', () => set3DMode(false));
btnNotes.addEventListener('click', () => toggleNotes());
btnCloseNotes.addEventListener('click', () => toggleNotes(false));
btnGrid.addEventListener('click', () => (gridModal.hidden = !gridModal.hidden));
slideCounter.title = 'Mở mục lục 14 slide (Phím G)';
slideCounter.addEventListener('click', () => (gridModal.hidden = !gridModal.hidden));
btnCloseGrid.addEventListener('click', () => (gridModal.hidden = true));
btnCloseLightbox.addEventListener('click', () => (lightboxModal.hidden = true));

btnFullscreen.addEventListener('click', () => {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen?.();
  } else {
    document.exitFullscreen?.();
  }
});

slideDots.addEventListener('click', (e) => {
  const b = e.target.closest('[data-goto]');
  if (b) goToSlide(Number(b.dataset.goto));
});

overviewGrid.addEventListener('click', (e) => {
  const b = e.target.closest('[data-goto]');
  if (b) {
    gridModal.hidden = true;
    goToSlide(Number(b.dataset.goto));
  }
});

gridModal.addEventListener('click', (e) => {
  if (e.target === gridModal) gridModal.hidden = true;
});

lightboxModal.addEventListener('click', (e) => {
  if (e.target === lightboxModal) lightboxModal.hidden = true;
});

// Phím tắt thuyết trình chuẩn sân khấu
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (!lightboxModal.hidden || !gridModal.hidden) {
      closeAllModals();
    } else if (state.mode3D) {
      set3DMode(false);
    } else if (state.notesOpen) {
      toggleNotes(false);
    }
    return;
  }
  if (!lightboxModal.hidden || !gridModal.hidden) return;

  if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && !e.target.closest('button'))) {
    e.preventDefault();
    goToSlide(state.slide + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
    e.preventDefault();
    goToSlide(state.slide - 1);
  } else if (e.key === 'Home') {
    goToSlide(0);
  } else if (e.key === 'End') {
    goToSlide(SLIDE_META.length - 1);
  } else if (e.key.toLowerCase() === 'g') {
    gridModal.hidden = !gridModal.hidden;
  } else if (e.key.toLowerCase() === 'n') {
    toggleNotes();
  } else if (e.key.toLowerCase() === 'f') {
    btnFullscreen.click();
  } else if (e.key === '3') {
    set3DMode(!state.mode3D);
  } else if (e.key.toLowerCase() === 't') {
    setTheme(state.theme === 'light' ? 'dark' : 'light');
  }
});

// Khởi chạy
setTheme('light');
buildNavigationShell();
goToSlide(0);
