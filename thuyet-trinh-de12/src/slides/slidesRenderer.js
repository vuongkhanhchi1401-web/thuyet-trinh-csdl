import { DB_DATA } from '../data/dbData.js';
import {
  PROJECT_INFO,
  TABLES_META,
  BUSINESS_RULES,
  EER_COMPARISON,
  NORMALIZATION_PROOFS,
  RELATIONAL_ALGEBRA,
} from '../data/schemaMeta.js';
import {
  fmtVND,
  fmtNum,
  highlightSQL,
  computeViewTongTien,
  buildAllQueries,
  runSpDoUongBanChay,
  SP_THANHTOAN_CASES,
} from '../data/queryEngine.js';

const ALL_QUERIES = buildAllQueries();
const VIEW_ROWS = computeViewTongTien();

function statusPill(text) {
  if (text === 'Đã thanh toán' || text === 'Đủ dùng') {
    return `<span class="pill pill-ok">${text}</span>`;
  }
  if (text === 'Đang phục vụ' || text === 'Sắp hết') {
    return `<span class="pill pill-warn">${text}</span>`;
  }
  if (text === 'Hết') {
    return `<span class="pill pill-err">${text}</span>`;
  }
  return text;
}

function renderDataTable(headers, columns, rows, moneyCols = [], maxRows = 50) {
  const slice = rows.slice(0, maxRows);
  return `
    <div class="table-wrap">
      <table class="data-table">
        <thead>
          <tr>${headers.map((h) => `<th>${h}</th>`).join('')}</tr>
        </thead>
        <tbody>
          ${slice
            .map(
              (r) => `<tr>${columns
                .map((c) => {
                  let val = r[c];
                  if (moneyCols.includes(c)) val = `<span class="num-gold">${fmtVND(val)}</span>`;
                  else if (c === 'TrangThai' || c === 'TinhTrang') val = statusPill(val);
                  else if (c === 'Nam' || c === 'Thang') val = `<span class="mono">${val}</span>`;
                  else if (typeof val === 'number') val = `<span class="mono">${fmtNum(val)}</span>`;
                  else if (c.startsWith('Ma')) val = `<span class="code-chip">${val}</span>`;
                  return `<td>${val ?? '—'}</td>`;
                })
                .join('')}</tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>
  `;
}

// =====================================================================
// SLIDE 01: HERO COVER
// =====================================================================
function slide01Hero() {
  return `
    <div class="slide-hero">
      <div class="hero-left">
        <div class="uni-bar">
          <div class="uni-logo-pill">
            <img src="./assets/images/logo-tlu.png" alt="Thang Long University" />
          </div>
          <div class="uni-text">
            <span class="uni-name">${PROJECT_INFO.university}</span>
            <span class="uni-sub">${PROJECT_INFO.faculty} · ${PROJECT_INFO.course}</span>
          </div>
        </div>

        <div class="eyebrow-tag">
          <span class="dot-live"></span>
          ${PROJECT_INFO.topicCode} · ${PROJECT_INFO.dbms} · ${PROJECT_INFO.group} — Lớp ${PROJECT_INFO.className}
        </div>

        <h1 class="hero-title">
          Cơ Sở Dữ Liệu<br />
          <span class="text-gold-gradient">Quản Lý Quán Cà Phê</span>
        </h1>

        <p class="hero-lead">
          Thiết kế chuẩn <strong>3NF</strong> gồm <strong>8 bảng</strong>, chuyên biệt hóa <strong>EER</strong>,
          <strong>View</strong>, <strong>10 truy vấn SQL</strong>, <strong>Trigger trừ kho tự động</strong>,
          <strong>2 Stored Procedure</strong>, giao dịch <strong>ACID</strong> và <strong>Đại số quan hệ</strong>.
        </p>

        <div class="members-grid">
          ${PROJECT_INFO.members
            .map(
              (m) => `
            <div class="member-card" style="--accent:${m.color}">
              <div class="member-top">
                <span class="member-id">${m.id}</span>
                <span class="member-ratio">${m.ratio}</span>
              </div>
              <div class="member-name">${m.name}</div>
              <div class="member-role">${m.role}</div>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="hero-actions">
          <button class="btn btn-primary" data-action="next-slide">
            Bắt đầu thuyết trình
            <span class="arrow">→</span>
          </button>
          <button class="btn btn-glass" data-action="toggle-3d">
            Xem 3D toàn màn hình
          </button>
          <span class="kbd-hint">Phím <kbd>←</kbd> <kbd>→</kbd> · <kbd>G</kbd> Mục lục · <kbd>N</kbd> Ghi chú · <kbd>F</kbd> Toàn màn hình</span>
        </div>
      </div>

      <div class="floating-3d-tip">
        <span>Kéo chuột xoay tách 3D · Cuộn thu phóng · Nhấp đúp đặt lại góc nhìn</span>
      </div>
    </div>
  `;
}

// =====================================================================
// SLIDE 02: PHÂN TÍCH BÀI TOÁN & 8 THỰC THỂ
// =====================================================================
function slide02Domain() {
  const functions = [
    'Quản lý danh mục, thực đơn 14 đồ uống và tra cứu công thức pha chế từng ly.',
    'Quản lý kho 12 nguyên liệu, cảnh báo Hết / Sắp hết và tự động trừ tồn kho khi bán.',
    'Quản lý 8 bàn theo 3 khu vực và 2 nhóm nhân viên chuyên biệt (Pha chế & Phục vụ).',
    'Lập hóa đơn, thêm chi tiết món an toàn trong giao dịch ACID và thanh toán có điều kiện.',
    'Thống kê tổng tiền hóa đơn, doanh thu tháng/năm, doanh thu nhân viên & món bán chạy.',
  ];
  return `
    <div class="slide-standard">
      <div class="slide-header">
        <span class="section-tag">Chương 1 · Phân tích bài toán</span>
        <h2>Bối Cảnh Nghiệp Vụ &amp; <span class="text-gold">8 Đối Tượng Quản Lý</span></h2>
      </div>

      <div class="grid-2-asym">
        <div class="glass-card">
          <div class="card-title">Bài toán &amp; 5 Nhóm chức năng chính</div>
          <p class="card-desc">
            Thay thế sổ sách thủ công rời rạc bằng hệ quản trị <strong>Microsoft SQL Server</strong> giúp kiểm soát chính xác
            định lượng nguyên liệu tiêu hao theo từng ly đồ uống bán ra và tổng hợp doanh thu tức thời.
          </p>
          <ul class="feature-list">
            ${functions.map((f, i) => `<li><span class="step-num">0${i + 1}</span><span>${f}</span></li>`).join('')}
          </ul>
          <div class="highlight-strip">
            <span><strong>6</strong> Thực thể chính</span>
            <span class="sep">·</span>
            <span><strong>2</strong> Thực thể liên kết tách N:M (<code class="inline-code">CONGTHUC</code>, <code class="inline-code">CT_HOADON</code>)</span>
          </div>
        </div>

        <div class="glass-card">
          <div class="card-title">Bản đồ 8 Thực thể &amp; Vai trò</div>
          <div class="entity-mini-grid">
            ${TABLES_META.map(
              (t) => `
              <div class="entity-mini ${t.type === 'junction' ? 'is-junction' : ''}">
                <div class="entity-mini-head">
                  <span class="mono bold">${t.name}</span>
                  <span class="mini-badge">${t.type === 'junction' ? 'N:M' : 'CHÍNH'}</span>
                </div>
                <div class="entity-mini-pk">PK: ${t.pk.join(', ')}</div>
                <div class="entity-mini-desc">${t.summary}</div>
              </div>
            `
            ).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

// =====================================================================
// SLIDE 03: 6 QUY ĐỊNH NGHIỆP VỤ -> RÀNG BUỘC SQL
// =====================================================================
function slide03Rules() {
  return `
    <div class="slide-standard">
      <div class="slide-header">
        <span class="section-tag">Chương 1 · Mục 1.4</span>
        <h2>Chuyển <span class="text-gold">6 Quy Định Nghiệp Vụ</span> Thành Ràng Buộc SQL Server</h2>
      </div>

      <div class="rules-grid">
        ${BUSINESS_RULES.map(
          (r) => `
          <div class="rule-card glass-card">
            <div class="rule-head">
              <span class="rule-num">${r.id}</span>
              <span class="pill pill-gold">${r.tag}</span>
            </div>
            <div class="rule-text">${r.rule}</div>
            <div class="rule-sql">
              <span class="arrow-sql">↳ SQL</span>
              <span>${r.sql}</span>
            </div>
          </div>
        `
        ).join('')}
      </div>
    </div>
  `;
}

// =====================================================================
// SLIDE 04: SƠ ĐỒ ERD & KHÁM PHÁ KIẾN TRÚC 3D 8 BẢNG
// =====================================================================
function slide04Schema3D(ctx) {
  const activeName = ctx.selectedTable || 'DOUONG';
  const tbl = TABLES_META.find((t) => t.name === activeName) || TABLES_META[1];

  return `
    <div class="slide-schema-overlay">
      <div class="schema-panel glass-card">
        <div class="schema-panel-head">
          <div>
            <span class="section-tag">Chương 2 · ERD &amp; Mô hình 3D</span>
            <h2 class="compact-h2">Kiến Trúc <span class="text-gold">8 Bảng 3D</span></h2>
          </div>
          <span class="pill ${tbl.type === 'junction' ? 'pill-cyan' : 'pill-gold'}">
            ${tbl.type === 'junction' ? 'Liên kết N:M' : 'Thực thể chính'}
          </span>
        </div>

        <div class="table-chips">
          ${TABLES_META.map(
            (t) => `
            <button class="chip-btn ${t.name === activeName ? 'active' : ''}" data-select-table="${t.name}">
              ${t.name}
            </button>
          `
          ).join('')}
        </div>

        <div class="inspector-box">
          <div class="inspector-title">
            <span class="mono">${tbl.name}</span>
            <span class="muted">· ${tbl.label} (${tbl.rowCount} dòng mẫu)</span>
          </div>
          <p class="inspector-desc">${tbl.summary}</p>
          <div class="col-list">
            ${tbl.columns
              .map(
                (c) => `
              <div class="col-row">
                <span class="col-name mono">${c.name}</span>
                <span class="col-type mono">${c.type}</span>
                ${c.key ? `<span class="key-badge key-${c.key.includes('PK') ? 'pk' : c.key.includes('FK') ? 'fk' : 'ck'}">${c.key}</span>` : '<span></span>'}
                <span class="col-note">${c.note}</span>
              </div>
            `
              )
              .join('')}
          </div>
          <div class="constraints-bar">
            ${tbl.constraints.map((c) => `<span class="mini-tag">${c}</span>`).join('')}
          </div>
        </div>

        <div class="schema-actions">
          <button class="btn btn-primary btn-sm" data-lightbox="./assets/images/erd.png" data-caption="Hình 1. Sơ đồ Thực thể - Mối quan hệ (ERD) chuẩn Crow's Foot">
            Xem ảnh ERD gốc
          </button>
          <button class="btn btn-glass btn-sm" data-lightbox="./assets/images/relational-model.png" data-caption="Hình 3. Mô hình quan hệ 8 bảng trên Microsoft SQL Server">
            Mô hình quan hệ
          </button>
          <button class="btn btn-glass btn-sm" data-action="toggle-3d">
            Xem 3D toàn màn hình
          </button>
        </div>
      </div>

      <div class="floating-3d-tip">
        <span>Kéo chuột xoay · Cuộn thu phóng · Nhấn khối bảng xem cột · Nhấp đúp đặt lại góc 3D</span>
      </div>
    </div>
  `;
}

// =====================================================================
// SLIDE 05: MÔ HÌNH EER 3D TƯƠNG TÁC & SO SÁNH 2 PHƯƠNG PHÁP ÁNH XẠ
// =====================================================================
function slide05EER(ctx) {
  const mode = ctx.eerMode || 'eer';
  const tab = ctx.eerTab || 'detail';
  const sel = ctx.selectedEerNode || 'NHANVIEN';

  const modeDescriptions = {
    eer: {
      badge: 'Toàn phần · Rời nhau (d)',
      tone: 'pill-gold',
      text: 'Mọi nhân viên kế thừa thuộc tính chung (MaNV, HoTen) và thuộc đúng một trong hai nhóm chuyên biệt: NV_PHACHE hoặc NV_PHUCVU.',
    },
    pp1: {
      badge: 'Phương pháp 1 · Đã chọn',
      tone: 'pill-ok',
      text: 'Gộp về 1 bảng NHANVIEN kèm cột LoaiNV và ràng buộc CHECK. Truy vấn không cần JOIN và kiểm soát tuyệt đối tính toàn phần & rời nhau.',
    },
    pp2: {
      badge: 'Phương pháp 2 · 3 bảng',
      tone: 'pill-warn',
      text: 'Tách thành 3 bảng chung khóa chính MaNV. Không phát sinh NULL nhưng phải JOIN khi tra cứu và cần thêm Trigger để đảm bảo rời nhau.',
    },
  };
  const info = modeDescriptions[mode];

  const staffRows =
    sel === 'NV_PHACHE'
      ? DB_DATA.NHANVIEN.filter((n) => n.LoaiNV === 'Pha chế')
      : sel === 'NV_PHUCVU'
        ? DB_DATA.NHANVIEN.filter((n) => n.LoaiNV === 'Phục vụ')
        : DB_DATA.NHANVIEN;

  const detailHtml = `
    <div class="eer-mode-note">
      <div class="eer-note-head">
        <span class="pill ${info.tone}">${info.badge}</span>
      </div>
      <p>${info.text}</p>
    </div>

    ${
      mode !== 'pp1'
        ? `<div class="table-chips">
            ${[
              { id: 'NHANVIEN', label: 'NHANVIEN (Cha · 6)' },
              { id: 'NV_PHACHE', label: 'NV_PHACHE (3)' },
              { id: 'NV_PHUCVU', label: 'NV_PHUCVU (3)' },
            ]
              .map(
                (n) => `<button class="chip-btn ${sel === n.id ? 'active' : ''}" data-select-eer="${n.id}">${n.label}</button>`
              )
              .join('')}
          </div>`
        : ''
    }

    <div class="eer-staff-box">
      <div class="sub-section-title">
        ${
          mode === 'pp1'
            ? 'Dữ liệu thực tế trong bảng NHANVIEN hợp nhất (6 nhân viên)'
            : sel === 'NV_PHACHE'
              ? 'Nhân viên Pha chế — Thuộc tính riêng: ChungChi'
              : sel === 'NV_PHUCVU'
                ? 'Nhân viên Phục vụ — Thuộc tính riêng: KhuVucPhuTrach'
                : 'Toàn bộ nhân viên — Thuộc tính chung: MaNV, HoTen'
        }
      </div>
      <div class="table-wrap">
        <table class="data-table eer-mini-table">
          <thead>
            <tr>
              <th>Mã</th>
              <th>Họ tên</th>
              <th>${sel === 'NV_PHACHE' ? 'Chứng chỉ' : sel === 'NV_PHUCVU' ? 'Khu vực phụ trách' : 'Chuyên biệt'}</th>
            </tr>
          </thead>
          <tbody>
            ${staffRows
              .map(
                (r) => `
              <tr>
                <td><span class="code-chip">${r.MaNV}</span></td>
                <td class="bold">${r.HoTen}</td>
                <td>${
                  r.LoaiNV === 'Pha chế'
                    ? `<span class="pill pill-gold">${r.ChungChi}</span>`
                    : `<span class="pill pill-cyan">${r.KhuVucPhuTrach}</span>`
                }</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  const compareHtml = `
    <div class="table-wrap">
      <table class="data-table compare-table eer-compare-compact">
        <thead>
          <tr>
            <th style="width:24%">Tiêu chí</th>
            <th style="width:38%">PP1 (Đã chọn)</th>
            <th style="width:38%">PP2 (3 bảng)</th>
          </tr>
        </thead>
        <tbody>
          ${EER_COMPARISON.map(
            (row) => `
            <tr>
              <td class="bold">${row.criteria}</td>
              <td class="${row.winner === 1 ? 'cell-highlight' : ''}">${row.pp1}</td>
              <td class="${row.winner === 2 ? 'cell-highlight' : ''}">${row.pp2}</td>
            </tr>
          `
          ).join('')}
        </tbody>
      </table>
    </div>
  `;

  return `
    <div class="slide-schema-overlay">
      <div class="eer-panel glass-card">
        <div class="schema-panel-head">
          <div>
            <span class="section-tag">Chương 2 · Mục 2.2 · Nâng cao</span>
            <h2 class="compact-h2">Mô Hình <span class="text-gold">EER 3D</span> &amp; Ánh Xạ</h2>
          </div>
          <span class="pill ${info.tone}">${mode === 'eer' ? 'EER' : mode === 'pp1' ? 'PP1' : 'PP2'}</span>
        </div>

        <div class="eer-mode-bar">
          <button class="eer-mode-btn ${mode === 'eer' ? 'active' : ''}" data-eer-mode="eer">Mô hình EER</button>
          <button class="eer-mode-btn ${mode === 'pp1' ? 'active' : ''}" data-eer-mode="pp1">PP1 (1 bảng)</button>
          <button class="eer-mode-btn ${mode === 'pp2' ? 'active' : ''}" data-eer-mode="pp2">PP2 (3 bảng)</button>
        </div>

        <div class="eer-subtabs">
          <button class="pill-tab ${tab === 'detail' ? 'active' : ''}" data-eer-tab="detail">Chi tiết &amp; Nhân sự mẫu</button>
          <button class="pill-tab ${tab === 'compare' ? 'active' : ''}" data-eer-tab="compare">Bảng so sánh PP1 vs PP2</button>
        </div>

        <div class="eer-panel-body">
          ${tab === 'detail' ? detailHtml : compareHtml}
        </div>

        <div class="schema-actions">
          <button class="btn btn-primary btn-sm" data-lightbox="./assets/images/eer.png" data-caption="Hình 2. Sơ đồ EER chuyên biệt hóa NHANVIEN (Toàn phần & Rời nhau)">
            Xem sơ đồ EER gốc
          </button>
          <button class="btn btn-glass btn-sm" data-action="toggle-3d">
            Xem 3D toàn màn hình
          </button>
        </div>
      </div>

      <div class="floating-3d-tip">
        <span>Kéo chuột xoay &amp; cuộn thu phóng mô hình EER 3D trực tiếp · Nhấp đúp đặt lại góc nhìn</span>
      </div>
    </div>
  `;
}

// =====================================================================
// SLIDE 06: CHỨNG MINH 3NF & PHI CHUẨN HÓA CÓ CHỦ ĐÍCH
// =====================================================================
function slide06Normalization(ctx) {
  const activeIdx = ctx.nfIndex ?? 0;
  const proof = NORMALIZATION_PROOFS[activeIdx];
  return `
    <div class="slide-standard">
      <div class="slide-header">
        <span class="section-tag">Chương 2 · Mục 2.4</span>
        <h2>Chứng Minh Chuẩn <span class="text-gold">3NF</span> &amp; Phi Chuẩn Hóa Có Chủ Đích</h2>
      </div>

      <div class="grid-2-eq">
        <div class="glass-card">
          <div class="tab-bar">
            ${NORMALIZATION_PROOFS.map(
              (p, i) => `
              <button class="tab-btn ${i === activeIdx ? 'active' : ''}" data-nf-tab="${i}">
                ${p.table} <span class="badge-ok">3NF</span>
              </button>
            `
            ).join('')}
          </div>

          <div class="nf-schema-box">
            <div class="mono bold gold-text">${proof.schema}</div>
            <div class="muted small">${proof.keys}</div>
            <div class="fd-list">
              ${proof.fds.map((fd) => `<span class="fd-pill mono">${fd}</span>`).join('')}
            </div>
          </div>

          <div class="nf-steps">
            ${proof.steps
              .map(
                (s) => `
              <div class="nf-step">
                <span class="nf-badge">${s.nf}</span>
                <span>${s.text}</span>
              </div>
            `
              )
              .join('')}
          </div>

          <div class="mini-note">
            5 bảng còn lại (<code class="inline-code">DANHMUC, NGUYENLIEU, BAN, NHANVIEN, HOADON</code>) đều có khóa chính đơn &amp; không có phụ thuộc bắc cầu ⇒ <strong>Toàn bộ 8/8 bảng đạt 3NF</strong>.
          </div>
        </div>

        <div class="glass-card denorm-card">
          <div class="card-title">Hai điểm Phi chuẩn hóa có chủ đích (Bài 6)</div>
          <div class="denorm-item">
            <div class="denorm-head">
              <span class="mono bold text-gold">1. NGUYENLIEU.LuongTon</span>
              <span class="pill pill-ok">Cột dẫn xuất lưu trực tiếp</span>
            </div>
            <p>
              Về lý thuyết có thể tính từ tổng nhập trừ tổng xuất theo hóa đơn, nhưng nhóm lưu trực tiếp và cập nhật tự động qua <strong>Trigger</strong> để:
            </p>
            <ul class="bullet-compact">
              <li>Tra cứu tồn kho tức thời không cần quét lại toàn bộ lịch sử bán.</li>
              <li>Cài đặt được ràng buộc <code class="inline-code">CHECK (LuongTon >= 0)</code> chặn bán ngay khi thiếu hàng.</li>
            </ul>
          </div>

          <div class="denorm-item">
            <div class="denorm-head">
              <span class="mono bold text-cyan">2. CT_HOADON.DonGia</span>
              <span class="pill pill-cyan">Lưu giá bán lịch sử</span>
            </div>
            <p>
              Tách biệt với giá niêm yết hiện tại <code class="inline-code">DOUONG.GiaBan</code> để bảo toàn doanh thu lịch sử khi thực đơn đổi giá.
            </p>
            <div class="price-proof">
              <span>Ví dụ thực tế trong dữ liệu mẫu (<code class="inline-code">DU02 - Cà phê sữa đá</code>):</span>
              <div class="price-timeline">
                <span class="pill pill-warn">Tháng 09/2026: 33.000 đ</span>
                <span>→</span>
                <span class="pill pill-ok">Từ Tháng 10/2026: 35.000 đ</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// =====================================================================
// SLIDE 07: DỮ LIỆU MẪU (172 DÒNG) & VIEW v_TongTienHoaDon
// =====================================================================
function slide07DataAndView(ctx) {
  const activeTab = ctx.dataTab || 'VIEW';
  const stats = [
    { name: 'DANHMUC', count: 4, note: 'Có danh mục Trà' },
    { name: 'DOUONG', count: 14, note: '2 món chưa bán' },
    { name: 'NGUYENLIEU', count: 12, note: '1 Hết · 2 Sắp hết' },
    { name: 'CONGTHUC', count: 39, note: 'Đủ 14 món' },
    { name: 'BAN', count: 8, note: '3 khu vực' },
    { name: 'NHANVIEN', count: 6, note: 'NV06 chưa lập HĐ' },
    { name: 'HOADON', count: 28, note: '4 tháng (09–12/26)' },
    { name: 'CT_HOADON', count: 61, note: 'HD28 chưa có món' },
  ];

  let previewHtml = '';
  if (activeTab === 'VIEW') {
    previewHtml = `
      <div class="view-code-mini">
        <pre class="sql-pre"><code>${highlightSQL(
          `CREATE VIEW v_TongTienHoaDon AS\nSELECT hd.MaHD, hd.MaBan, b.KhuVuc, nv.HoTen AS TenNhanVien, hd.ThoiGian, hd.TrangThai,\n       ISNULL(SUM(ct.SoLuong * ct.DonGia), 0) AS TongTien\nFROM HOADON hd JOIN BAN b ON hd.MaBan = b.MaBan JOIN NHANVIEN nv ON hd.MaNV = nv.MaNV\nLEFT JOIN CT_HOADON ct ON hd.MaHD = ct.MaHD\nGROUP BY hd.MaHD, hd.MaBan, b.KhuVuc, nv.HoTen, hd.ThoiGian, hd.TrangThai;`
        )}</code></pre>
      </div>
      ${renderDataTable(
        ['Mã HĐ', 'Bàn', 'Khu vực', 'Nhân viên', 'Trạng thái', 'Tổng tiền'],
        ['MaHD', 'MaBan', 'KhuVuc', 'TenNhanVien', 'TrangThai', 'TongTien'],
        VIEW_ROWS,
        ['TongTien'],
        28
      )}
    `;
  } else {
    const rows = DB_DATA[activeTab] || [];
    const cols = rows.length ? Object.keys(rows[0]) : [];
    const moneyCols = cols.filter((c) => ['GiaBan', 'DonGia'].includes(c));
    previewHtml = renderDataTable(cols, cols, rows, moneyCols, 40);
  }

  return `
    <div class="slide-standard">
      <div class="slide-header flex-between">
        <div>
          <span class="section-tag">Chương 3 · CSDL &amp; View · Lê Ngân Hà</span>
          <h2>Dữ Liệu Mẫu (<span class="text-gold">172 Bản Ghi</span>) &amp; View <span class="mono text-cyan">v_TongTienHoaDon</span></h2>
        </div>
        <button class="btn btn-primary btn-sm" data-lightbox="./assets/images/ssms-view.png" data-caption="Hình 4. Kết quả truy vấn View v_TongTienHoaDon (28 hóa đơn trên SSMS)">
          Ảnh SSMS View
        </button>
      </div>

      <div class="kpi-strip-8">
        ${stats
          .map(
            (s) => `
          <button class="kpi-mini ${activeTab === s.name ? 'active' : ''}" data-data-tab="${s.name}">
            <div class="kpi-num">${s.count}</div>
            <div class="kpi-name mono">${s.name}</div>
            <div class="kpi-note">${s.note}</div>
          </button>
        `
          )
          .join('')}
      </div>

      <div class="glass-card data-explorer-card">
        <div class="explorer-toolbar">
          <div class="explorer-tabs">
            <button class="pill-tab ${activeTab === 'VIEW' ? 'active' : ''}" data-data-tab="VIEW">
              View v_TongTienHoaDon (28 HĐ · gồm HD28 = 0 đ)
            </button>
            <span class="muted small">Hoặc bấm vào 8 thẻ bảng phía trên để soi dữ liệu thật từ file .sql</span>
          </div>
          <span class="pill pill-ok">Nhập đủ mẫu trước khi tạo Trigger</span>
        </div>
        ${previewHtml}
      </div>
    </div>
  `;
}

// =====================================================================
// SLIDE 08 & 09: LIVE SQL STUDIO (CÂU 1–5 & CÂU 6–10)
// =====================================================================
function renderQueryStudio(startIdx, endIdx, activeQIdx, sectionLabel, headingHtml) {
  const subset = ALL_QUERIES.slice(startIdx, endIdx);
  const q = ALL_QUERIES[activeQIdx] || subset[0];

  // Mini visual bar bổ trợ cho các câu thống kê nổi bật
  let visualExtra = '';
  if (q.num === 4) {
    const maxV = Math.max(...q.rows.map((r) => r.DoanhThu));
    visualExtra = `
      <div class="mini-chart-bar">
        ${q.rows
          .map(
            (r) => `
          <div class="mbar-row">
            <span class="mono">T${String(r.Thang).padStart(2, '0')}/${r.Nam} (${r.SoHoaDon} HĐ)</span>
            <div class="mbar-track"><div class="mbar-fill" style="width:${Math.round((r.DoanhThu / maxV) * 100)}%"></div></div>
            <span class="num-gold">${fmtVND(r.DoanhThu)}</span>
          </div>
        `
          )
          .join('')}
        <div class="mbar-total">Tổng doanh thu 4 tháng (25 HĐ Đã thanh toán): <strong>7.313.000 đ</strong></div>
      </div>
    `;
  } else if (q.num === 8) {
    const maxV = Math.max(...q.rows.map((r) => r.DoanhThu), 1);
    visualExtra = `
      <div class="mini-chart-bar">
        ${q.rows
          .map(
            (r) => `
          <div class="mbar-row">
            <span class="small">${r.MaNV} · ${r.HoTen}</span>
            <div class="mbar-track"><div class="mbar-fill ${r.DoanhThu === 0 ? 'is-zero' : 'is-cyan'}" style="width:${Math.max(2, Math.round((r.DoanhThu / maxV) * 100))}%"></div></div>
            <span class="${r.DoanhThu === 0 ? 'muted' : 'num-gold'}">${fmtVND(r.DoanhThu)}</span>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }

  return `
    <div class="slide-standard">
      <div class="slide-header flex-between">
        <div>
          <span class="section-tag">${sectionLabel}</span>
          <h2>${headingHtml}</h2>
        </div>
        <button class="btn btn-primary btn-sm" data-lightbox="${q.ssmsImg}" data-caption="Ảnh chụp kết quả thực thi trên Microsoft SQL Server (SSMS) — ${q.title}">
          Xem ảnh SSMS Câu ${q.num}
        </button>
      </div>

      <div class="query-tabs">
        ${subset
          .map(
            (item) => `
          <button class="q-tab ${item.num === q.num ? 'active' : ''}" data-select-query="${item.num - 1}">
            <span class="q-num">Câu ${item.num}</span>
            <span class="q-short">${item.shortTitle}</span>
          </button>
        `
          )
          .join('')}
      </div>

      <div class="grid-sql-studio">
        <div class="glass-card sql-code-panel">
          <div class="sql-panel-head">
            <span class="bold">${q.title}</span>
            <span class="pill pill-gold">${q.badge}</span>
          </div>
          <pre class="sql-pre"><code>${highlightSQL(q.sql)}</code></pre>
          <div class="sql-explain">
            <span class="explain-label">Giải thích:</span> ${q.explain}
          </div>
          ${visualExtra}
        </div>

        <div class="glass-card sql-result-panel">
          <div class="sql-panel-head">
            <span class="bold">Kết quả chạy trực tiếp (${q.rows.length} dòng)</span>
            <span class="pill pill-ok">Khớp 100% SSMS</span>
          </div>
          ${renderDataTable(q.headers, q.columns, q.rows, q.moneyCols, 30)}
          ${
            q.rows.length <= 6
              ? `<div class="query-insight-foot">
                   <span>Tính trực tiếp từ <strong>172 bản ghi mẫu</strong> (<code class="inline-code">De12_QuanLyQuanCaPhe.sql</code>)</span>
                   <button class="chip-btn" data-lightbox="${q.ssmsImg}" data-caption="Ảnh đối chiếu SSMS — ${q.title}">Đối chiếu ảnh SSMS</button>
                 </div>`
              : ''
          }
        </div>
      </div>
    </div>
  `;
}

// =====================================================================
// SLIDE 10: TRIGGER LIVE SIMULATOR (trg_CT_HOADON_TruNguyenLieu)
// =====================================================================
function slide10Trigger(ctx) {
  const state = ctx.triggerState || {
    step: 'initial', // 'initial' | 'case1' | 'case2'
    nl01: 2500,
    nl02: 3000,
    nl06: 70,
    hd27Items: [{ MaDU: 'DU01', TenDU: 'Cà phê đen đá', SoLuong: 2, DonGia: 29000 }],
    log: 'Sẵn sàng kiểm thử Trigger AFTER INSERT trên bảng CT_HOADON (Hóa đơn HD27).',
    tone: 'neutral',
  };

  const stockCards = [
    { id: 'NL01', name: 'Cà phê rang xay', val: state.nl01, init: 2500, min: 500, unit: 'g' },
    { id: 'NL02', name: 'Sữa đặc có đường', val: state.nl02, init: 3000, min: 600, unit: 'ml' },
    { id: 'NL06', name: 'Siro đào (Sắp hết!)', val: state.nl06, init: 70, min: 200, unit: 'ml' },
  ];

  return `
    <div class="slide-standard">
      <div class="slide-header flex-between">
        <div>
          <span class="section-tag">Chương 4 · Mục 4.1 · Nguyễn Thế Anh</span>
          <h2>Trigger Tự Động Trừ Kho <span class="mono text-gold">trg_CT_HOADON_TruNguyenLieu</span></h2>
        </div>
        <div class="btn-group">
          <button class="btn btn-glass btn-sm" data-lightbox="./assets/images/ssms-trigger-ok.png" data-caption="Hình 15. Kiểm thử Trigger trường hợp 1 (đủ nguyên liệu)">SSMS Case 1</button>
          <button class="btn btn-glass btn-sm" data-lightbox="./assets/images/ssms-trigger-err.png" data-caption="Hình 16. Kiểm thử Trigger trường hợp 2 (thiếu Siro đào — lỗi Msg 547)">SSMS Case 2</button>
        </div>
      </div>

      <div class="grid-2-asym">
        <div class="glass-card">
          <div class="card-title">Mã Trigger &amp; Bảng điều khiển kiểm thử trên HD27</div>
          <pre class="sql-pre compact-pre"><code>${highlightSQL(
            `CREATE TRIGGER trg_CT_HOADON_TruNguyenLieu\nON CT_HOADON AFTER INSERT AS\nBEGIN\n  SET NOCOUNT ON;\n  UPDATE nl SET nl.LuongTon = nl.LuongTon - t.TongCanTru\n  FROM NGUYENLIEU nl\n  JOIN (\n    SELECT ct.MaNL, SUM(i.SoLuong * ct.DinhLuong) AS TongCanTru\n    FROM inserted i JOIN CONGTHUC ct ON i.MaDU = ct.MaDU\n    GROUP BY ct.MaNL\n  ) t ON nl.MaNL = t.MaNL;\nEND;`
          )}</code></pre>

          <div class="sim-controls-row">
            <button class="btn btn-emerald" data-trigger-sim="case1">
              Case 1: +2 ly DU02 (Đủ kho)
            </button>
            <button class="btn btn-crimson" data-trigger-sim="case2">
              Case 2: +3 ly DU05 (Thiếu Siro)
            </button>
            <button class="btn btn-glass btn-reset-auto" data-trigger-sim="reset">Đặt lại</button>
          </div>

          <div class="formula-strip">
            <div><strong class="text-emerald">Case 1:</strong> 2 ly DU02 → trừ 50g NL01 và 60ml NL02 (Hợp lệ)</div>
            <div><strong class="text-crimson">Case 2:</strong> 3 ly DU05 → cần 90ml NL06 &gt; 70ml tồn (Chặn bởi CHECK)</div>
          </div>

          <div class="sim-console tone-${state.tone}">
            <div class="console-tag">${state.tone === 'error' ? 'SQL SERVER ERROR — MSG 547' : state.tone === 'ok' ? 'TRIGGER EXECUTED SUCCESSFULLY' : 'LIVE SIMULATOR READY'}</div>
            <div>${state.log}</div>
          </div>
        </div>

        <div class="glass-card">
          <div class="card-title">Biến động kho NGUYENLIEU &amp; bảng CT_HOADON (HD27)</div>
          <div class="stock-gauges">
            ${stockCards
              .map((s) => {
                const pct = Math.min(100, Math.round((s.val / Math.max(s.init, s.min * 2)) * 100));
                const diff = s.val - s.init;
                const isLow = s.val < s.min;
                return `
                  <div class="gauge-item ${isLow ? 'is-low' : ''}">
                    <div class="gauge-top">
                      <span><span class="code-chip">${s.id}</span> <strong>${s.name}</strong></span>
                      <span class="mono bold ${diff < 0 ? 'text-emerald' : ''}">
                        ${fmtNum(s.val)} ${s.unit}
                        ${diff < 0 ? `<small class="diff-badge">(${diff}${s.unit})</small>` : ''}
                      </span>
                    </div>
                    <div class="gauge-track">
                      <div class="gauge-fill ${isLow ? 'fill-warn' : 'fill-ok'}" style="width:${pct}%"></div>
                    </div>
                    <div class="gauge-meta">Mức tối thiểu: ${s.min} ${s.unit} · CHECK (LuongTon >= 0)</div>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="sub-section-title">Các dòng hiện có trong CT_HOADON (MaHD = 'HD27')</div>
          ${renderDataTable(
            ['Mã ĐU', 'Tên đồ uống', 'SL', 'Đơn giá'],
            ['MaDU', 'TenDU', 'SoLuong', 'DonGia'],
            state.hd27Items,
            ['DonGia']
          )}
        </div>
      </div>
    </div>
  `;
}

// =====================================================================
// SLIDE 11: STORED PROCEDURES (sp_DoUongBanChay & sp_ThanhToan)
// =====================================================================
function slide11StoredProcs(ctx) {
  const month = ctx.spMonth || 11;
  const spRows = runSpDoUongBanChay(month, 2026);
  const payCaseKey = ctx.spPayCase || 'HD26';
  const payCase = SP_THANHTOAN_CASES[payCaseKey];

  return `
    <div class="slide-standard">
      <div class="slide-header flex-between">
        <div>
          <span class="section-tag">Chương 4 · Mục 4.2 · Nguyễn Thế Anh</span>
          <h2>Hai Thủ Tục <span class="mono text-gold">sp_DoUongBanChay</span> &amp; <span class="mono text-cyan">sp_ThanhToan</span></h2>
        </div>
        <div class="btn-group">
          <button class="btn btn-glass btn-sm" data-lightbox="./assets/images/ssms-sp-banchay.png" data-caption="Hình 17. Kết quả sp_DoUongBanChay(11, 2026) trên SSMS">SSMS Bán chạy</button>
          <button class="btn btn-glass btn-sm" data-lightbox="./assets/images/ssms-sp-thanhtoan.png" data-caption="Hình 18. Kết quả sp_ThanhToan với HD26, HD28 và HD01">SSMS Thanh toán</button>
        </div>
      </div>

      <div class="grid-2-eq">
        <div class="glass-card">
          <div class="sql-panel-head">
            <span class="mono bold text-gold sp-head-cmd">EXEC sp_DoUongBanChay(${month}, 2026)</span>
            <div class="month-pills">
              ${[9, 10, 11, 12]
                .map((m) => `<button class="chip-btn ${m === month ? 'active' : ''}" data-sp-month="${m}">T${m}</button>`)
                .join('')}
            </div>
          </div>
          <p class="muted small" style="margin-bottom:8px">Trả về <strong>${spRows.length} đồ uống</strong> đã bán trong tháng ${month}/2026 (sắp xếp giảm dần theo số ly &amp; doanh thu).</p>
          ${renderDataTable(
            ['Mã ĐU', 'Tên đồ uống', 'Số ly', 'Doanh thu'],
            ['MaDU', 'TenDU', 'TongSoLy', 'DoanhThu'],
            spRows,
            ['DoanhThu'],
            15
          )}
        </div>

        <div class="glass-card">
          <div class="card-title">sp_ThanhToan(@MaHD) — 1 lệnh UPDATE duy nhất</div>
          <pre class="sql-pre compact-pre"><code>${highlightSQL(
            `CREATE PROCEDURE sp_ThanhToan @MaHD VARCHAR(10) AS\nBEGIN\n  UPDATE HOADON SET TrangThai = N'Đã thanh toán'\n  WHERE MaHD = @MaHD\n    AND TrangThai = N'Đang phục vụ'\n    AND EXISTS (\n      SELECT 1 FROM CT_HOADON\n      WHERE CT_HOADON.MaHD = HOADON.MaHD\n    );\nEND;`
          )}</code></pre>

          <div class="sim-controls-grid-3">
            ${[
              { id: 'HD26', sub: 'Hợp lệ · 2 món' },
              { id: 'HD28', sub: 'Chưa có món' },
              { id: 'HD01', sub: 'Đã thanh toán' },
            ]
              .map(
                (item) => `
              <button class="chip-btn sp-pay-btn ${payCaseKey === item.id ? 'active' : ''}" data-sp-pay="${item.id}">
                <span>EXEC '${item.id}'</span>
                <span class="sp-pay-sub">${item.sub}</span>
              </button>
            `
              )
              .join('')}
          </div>

          <div class="pay-result-card tone-${payCase.resultTone === 'success' ? 'ok' : 'warn'}">
            <div class="pay-result-top">
              <span class="mono bold">${payCase.maHD} · Bàn ${payCase.maBan} · ${payCase.itemCount} dòng chi tiết</span>
              <span class="pill ${payCase.affected === 1 ? 'pill-ok' : 'pill-warn'}">(${payCase.affected} row${payCase.affected === 1 ? '' : 's'} affected)</span>
            </div>
            <div class="pay-transition">
              ${statusPill(payCase.beforeStatus)} <span class="arrow-lg">→</span> ${statusPill(payCase.afterStatus)}
            </div>
            <p class="small">${payCase.reason}</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

// =====================================================================
// SLIDE 12: GIAO DỊCH ACID (ROLLBACK vs COMMIT)
// =====================================================================
function slide12Acid(ctx) {
  const mode = ctx.acidMode || 'idle'; // 'idle' | 'begin' | 'rollback' | 'commit'

  // Mức tồn kho trước giao dịch (sau khi Case 1 Trigger đã trừ NL01=2450, NL02=2940 theo đúng báo cáo!)
  const baseStock = { NL01: 2450, NL02: 2940, NL03: 4500, NL04: 2000 };
  const delta = { NL01: -65, NL02: -35, NL03: -80, NL04: -30 };
  const applied = mode === 'begin' || mode === 'commit';
  const curStock = {
    NL01: baseStock.NL01 + (applied ? delta.NL01 : 0),
    NL02: baseStock.NL02 + (applied ? delta.NL02 : 0),
    NL03: baseStock.NL03 + (applied ? delta.NL03 : 0),
    NL04: baseStock.NL04 + (applied ? delta.NL04 : 0),
  };

  const stateLabels = {
    idle: { badge: 'TRẠNG THÁI BAN ĐẦU', tone: 'neutral', hd29: 'Chưa tồn tại trong HOADON', desc: 'Bấm lần lượt các bước bên trái để mô phỏng giao dịch thêm hóa đơn HD29 (Bàn B05, NV04) gồm 2 ly DU01 + 1 ly DU03.' },
    begin: { badge: 'BÊN TRONG BEGIN TRANSACTION (CHƯA CHỐT)', tone: 'warn', hd29: 'HD29 xuất hiện TẠM THỜI (chờ quyết định)', desc: 'SQL Server đã thêm tạm HD29, 2 dòng CT_HOADON và Trigger đã trừ tạm 4 nguyên liệu (NL01: 2.385, NL02: 2.905, NL03: 4.420, NL04: 1.970).' },
    rollback: { badge: 'LẦN 1 · ROLLBACK — ATOMICITY (NGUYÊN TỐ)', tone: 'error', hd29: 'HD29 đã biến mất hoàn toàn!', desc: 'Toàn bộ thay đổi trên HOADON, CT_HOADON và cả tồn kho Trigger vừa trừ đều hoàn tác đồng thời về nguyên trạng (2.450 / 2.940 / 4.500 / 2.000).' },
    commit: { badge: 'LẦN 2 · COMMIT — DURABILITY (BỀN VỮNG)', tone: 'ok', hd29: 'HD29 đã ghi bền vững xuống đĩa!', desc: 'HD29, 2 dòng chi tiết và tồn kho mới (2.385 / 2.905 / 4.420 / 1.970) được ghi chính thức vào nhật ký giao dịch & tệp CSDL trên đĩa.' },
  };
  const info = stateLabels[mode];

  return `
    <div class="slide-standard">
      <div class="slide-header flex-between">
        <div>
          <span class="section-tag">Chương 4 · Mục 4.3 · Nguyễn Thế Anh</span>
          <h2>Minh Họa Giao Dịch <span class="text-gold">ACID</span>: <span class="text-crimson">ROLLBACK</span> vs <span class="text-emerald">COMMIT</span></h2>
        </div>
        <div class="btn-group">
          <button class="btn btn-glass btn-sm" data-lightbox="./assets/images/ssms-acid-rollback.png" data-caption="Hình 19. Giao dịch Lần 1 (ROLLBACK): HD29 không còn và tồn kho trở về như cũ">SSMS Rollback</button>
          <button class="btn btn-glass btn-sm" data-lightbox="./assets/images/ssms-acid-commit.png" data-caption="Hình 20. Giao dịch Lần 2 (COMMIT): HD29 và tồn kho mới lưu bền vững">SSMS Commit</button>
        </div>
      </div>

      <div class="grid-2-asym">
        <div class="glass-card">
          <div class="card-title">Kịch bản thêm HD29 (2 ly DU01 + 1 ly DU03)</div>
          <pre class="sql-pre compact-pre"><code>${highlightSQL(
            `BEGIN TRANSACTION;\n  INSERT INTO HOADON VALUES ('HD29', 'B05', 'NV04',\n    '2026-12-18T15:00:00', N'Đang phục vụ');\n  INSERT INTO CT_HOADON VALUES ('HD29', 'DU01', 2, 29000);\n  INSERT INTO CT_HOADON VALUES ('HD29', 'DU03', 1, 42000);\n-- Lần 1: ROLLBACK TRANSACTION;  (Nguyên tố - Atomicity)\n-- Lần 2: COMMIT TRANSACTION;    (Bền vững - Durability)`
          )}</code></pre>

          <div class="sim-controls-row">
            <button class="btn ${mode === 'begin' ? 'btn-primary' : 'btn-glass'}" data-acid-step="begin">1. BEGIN + INSERT</button>
            <button class="btn btn-crimson" data-acid-step="rollback">2. ROLLBACK (Atomicity)</button>
            <button class="btn btn-emerald" data-acid-step="commit">3. COMMIT (Durability)</button>
          </div>

          <div class="acid-flow-track">
            <div class="acid-step-node ${mode === 'idle' ? 'active' : 'done'}">
              <span class="mono">0</span>
              <span>Khởi tạo</span>
            </div>
            <span class="flow-line"></span>
            <div class="acid-step-node ${mode === 'begin' ? 'active' : mode === 'rollback' || mode === 'commit' ? 'done' : ''}">
              <span class="mono">1</span>
              <span>BEGIN + Trigger</span>
            </div>
            <span class="flow-line"></span>
            <div class="acid-step-node ${mode === 'rollback' ? 'active is-err' : mode === 'commit' ? 'active is-ok' : ''}">
              <span class="mono">2</span>
              <span>${mode === 'rollback' ? 'ROLLBACK' : mode === 'commit' ? 'COMMIT' : 'Chốt / Hủy'}</span>
            </div>
          </div>

          <div class="acid-summary-grid">
            <div class="acid-sum-row ${mode === 'rollback' ? 'is-active-err' : ''}">
              <span class="pill pill-err">Lần 1 · ROLLBACK</span>
              <span>Hủy đồng thời HD29, chi tiết và hoàn trả 4 nguyên liệu về nguyên trạng.</span>
            </div>
            <div class="acid-sum-row ${mode === 'commit' ? 'is-active-ok' : ''}">
              <span class="pill pill-ok">Lần 2 · COMMIT</span>
              <span>Ghi bền vững HD29 cùng tồn kho mới (2.385 / 2.905 / 4.420 / 1.970).</span>
            </div>
          </div>

          <div class="sim-console tone-${info.tone}">
            <div class="console-tag">${info.badge}</div>
            <div>${info.desc}</div>
          </div>
        </div>

        <div class="glass-card">
          <div class="card-title">Trạng thái trực tiếp HD29 &amp; 4 Nguyên liệu liên quan</div>
          <div class="hd29-banner tone-${info.tone}">
            <span class="mono bold">HOADON ('HD29')</span>
            <span>${info.hd29}</span>
          </div>

          <div class="acid-stock-grid">
            ${[
              { id: 'NL01', name: 'Cà phê rang xay', unit: 'g' },
              { id: 'NL02', name: 'Sữa đặc', unit: 'ml' },
              { id: 'NL03', name: 'Sữa tươi', unit: 'ml' },
              { id: 'NL04', name: 'Đường nước', unit: 'ml' },
            ]
              .map(
                (n) => `
              <div class="acid-metric ${applied ? 'is-changed' : ''}">
                <div class="acid-metric-head">
                  <span class="code-chip">${n.id}</span>
                  <span class="small muted">${n.name}</span>
                </div>
                <div class="acid-val mono">
                  ${fmtNum(curStock[n.id])} <small>${n.unit}</small>
                </div>
                <div class="acid-diff">
                  ${applied ? `<span class="text-gold">${delta[n.id]} ${n.unit} (từ ${fmtNum(baseStock[n.id])})</span>` : `<span class="muted">Nguyên trạng: ${fmtNum(baseStock[n.id])} ${n.unit}</span>`}
                </div>
              </div>
            `
              )
              .join('')}
          </div>

          <div class="acid-pillars">
            <div class="acid-pill-box">
              <strong class="text-crimson">A — Atomicity (Nguyên tố)</strong>
              <span>Hoặc tất cả các lệnh + Trigger cùng thành công, hoặc cùng hoàn tác toàn bộ khi ROLLBACK.</span>
            </div>
            <div class="acid-pill-box">
              <strong class="text-emerald">D — Durability (Bền vững)</strong>
              <span>Sau COMMIT, dữ liệu được ghi vào đĩa và giữ nguyên ngay cả khi khởi động lại SQL Server.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

// =====================================================================
// SLIDE 13: BIỂU THỨC ĐẠI SỐ QUAN HỆ (CÂU 1, 2, 6)
// =====================================================================
function slide13RelationalAlgebra(ctx) {
  const idx = ctx.raIndex ?? 0;
  const ra = RELATIONAL_ALGEBRA[idx];
  return `
    <div class="slide-standard">
      <div class="slide-header">
        <span class="section-tag">Chương 4 · Mục 4.4 · Nâng cao · Nguyễn Cao Minh</span>
        <h2>Biểu Thức <span class="text-gold">Đại Số Quan Hệ</span> Tương Đương</h2>
      </div>

      <div class="tab-bar center-tabs">
        ${[
          { label: 'Câu 1 · Thực đơn (14 đồ uống)' },
          { label: 'Câu 2 · Công thức món DU05' },
          { label: 'Câu 6 · Đồ uống chưa bán' },
        ]
          .map(
            (item, i) => `
          <button class="tab-btn ${i === idx ? 'active' : ''}" data-ra-tab="${i}">
            ${item.label}
          </button>
        `
          )
          .join('')}
      </div>

      <div class="glass-card ra-hero-formula">
        <div class="ra-expr">${ra.exprHtml}</div>
        ${ra.altHtml ? `<div class="ra-alt">${ra.altHtml}</div>` : ''}
      </div>

      <div class="grid-2-eq">
        <div class="glass-card">
          <div class="card-title">Phân tích từng bước thực hiện</div>
          <div class="ra-steps">
            ${ra.steps
              .map(
                (s, i) => `
              <div class="ra-step">
                <span class="step-num">B${i + 1}</span>
                <div>
                  <div class="bold text-gold">${s.op}</div>
                  <div class="muted">${s.desc}</div>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="glass-card">
          <div class="card-title">Câu lệnh SQL &amp; Kết quả mẫu tương đương (${ra.query})</div>
          <pre class="sql-pre compact-pre"><code>${highlightSQL(ra.sql)}</code></pre>
          ${(() => {
            const qRef = ALL_QUERIES[idx === 0 ? 0 : idx === 1 ? 1 : 5];
            return renderDataTable(qRef.headers, qRef.columns, qRef.rows, qRef.moneyCols, 5);
          })()}
          <div class="mini-note">
            Chuẩn phép toán Bài 3: Chọn (<strong class="text-gold">σ</strong>), Chiếu (<strong class="text-gold">π</strong>), Kết (<strong class="text-gold">⋈</strong>), Trừ tập hợp (<strong class="text-gold">−</strong>) và Kết ngoài trái (<strong class="text-gold">⟕</strong>).
          </div>
        </div>
      </div>
    </div>
  `;
}

// =====================================================================
// SLIDE 14: KẾT LUẬN, HẠN CHẾ & HƯỚNG PHÁT TRIỂN
// =====================================================================
function slide14Conclusion() {
  return `
    <div class="slide-standard">
      <div class="slide-header">
        <span class="section-tag">Tổng kết · Nhóm 4 · Lớp TA3801</span>
        <h2>Kết Luận, <span class="text-gold">Hạn Chế</span> &amp; Hướng Phát Triển</h2>
      </div>

      <div class="grid-3-outro">
        <div class="glass-card outro-card accent-ok">
          <div class="card-title">Kết quả đạt được</div>
          <ul class="bullet-compact">
            <li>Hoàn chỉnh từ phân tích nghiệp vụ, ERD, EER (Toàn phần &amp; Rời nhau) đến 8 bảng chuẩn <strong>3NF</strong>.</li>
            <li>Tệp <code class="inline-code">De12_QuanLyQuanCaPhe.sql</code> chạy liền mạch trên CSDL trống với <strong>172 bản ghi mẫu</strong>.</li>
            <li>View, 10 truy vấn, Trigger trừ kho, 2 Stored Procedure và kiểm thử <strong>ACID</strong> khớp hoàn toàn 100%.</li>
          </ul>
          <div class="outro-foot">
            <span class="pill pill-ok">8 bảng 3NF</span>
            <span class="pill pill-gold">7.313.000 đ doanh thu</span>
          </div>
        </div>

        <div class="glass-card outro-card accent-warn">
          <div class="card-title">Hạn chế hiện tại</div>
          <ul class="bullet-compact">
            <li>Mới theo dõi chiều xuất nguyên liệu khi bán, chưa có bảng quản lý phiếu nhập kho &amp; nhà cung cấp.</li>
            <li>Trigger trên <code class="inline-code">CT_HOADON</code> mới xử lý <code class="inline-code">INSERT</code>, chưa hoàn trả kho khi <code class="inline-code">UPDATE</code> hay <code class="inline-code">DELETE</code> món.</li>
            <li>Chưa mở rộng khuyến mãi, tích điểm khách hàng thân thiết hay lịch phân ca nhân viên.</li>
          </ul>
          <div class="outro-foot">
            <span class="pill pill-warn">Kho 1 chiều</span>
            <span class="pill pill-warn">Trigger INSERT</span>
          </div>
        </div>

        <div class="glass-card outro-card accent-cyan">
          <div class="card-title">Hướng phát triển</div>
          <ul class="bullet-compact">
            <li>Bổ sung <code class="inline-code">NHACUNGCAP</code>, <code class="inline-code">PHIEUNHAP</code>, <code class="inline-code">CT_PHIEUNHAP</code> &amp; mở rộng Trigger đủ <code class="inline-code">INSERT</code> <code class="inline-code">UPDATE</code> <code class="inline-code">DELETE</code>.</li>
            <li>Cài <strong>Filtered Unique Index</strong> trên <code class="inline-code">HOADON(MaBan)</code> lọc theo <code class="inline-code">Đang phục vụ</code>.</li>
            <li>Phát triển ứng dụng POS kết nối SQL Server, phân quyền riêng cho Quản lý, Pha chế &amp; Phục vụ.</li>
          </ul>
          <div class="outro-foot">
            <span class="pill pill-cyan">Kho 2 chiều</span>
            <span class="pill pill-cyan">Web POS + RBAC</span>
          </div>
        </div>
      </div>

      <div class="thankyou-banner glass-card">
        <div>
          <div class="thankyou-title">Cảm Ơn Thầy/Cô &amp; Các Bạn Đã Lắng Nghe!</div>
          <div class="muted">Nhóm 4 (Nguyễn Cao Minh · Lê Ngân Hà · Nguyễn Thế Anh) sẵn sàng giải đáp câu hỏi — nhấn <kbd>G</kbd> để mở nhanh bất kỳ slide nào.</div>
        </div>
        <div class="btn-group">
          <button class="btn btn-primary" data-action="open-grid">Mở mục lục Q&amp;A</button>
          <button class="btn btn-glass" data-action="goto-0">Về trang đầu</button>
        </div>
      </div>
    </div>
  `;
}

export function renderSlideContent(slideIndex, ctx) {
  switch (slideIndex) {
    case 0: return slide01Hero();
    case 1: return slide02Domain();
    case 2: return slide03Rules();
    case 3: return slide04Schema3D(ctx);
    case 4: return slide05EER(ctx);
    case 5: return slide06Normalization(ctx);
    case 6: return slide07DataAndView(ctx);
    case 7: return renderQueryStudio(0, 5, ctx.q15Index ?? 0, 'Chương 3 · 10 Truy vấn SQL (Phần 1/2) · Lê Ngân Hà', 'Truy Vấn Cơ Bản &amp; Tổng Hợp (<span class="text-gold">Câu 1 → Câu 5</span>)');
    case 8: return renderQueryStudio(5, 10, ctx.q610Index ?? 5, 'Chương 3 · 10 Truy vấn SQL (Phần 2/2) · Lê Ngân Hà', 'JOIN Nâng Cao, HAVING &amp; Subquery (<span class="text-gold">Câu 6 → Câu 10</span>)');
    case 9: return slide10Trigger(ctx);
    case 10: return slide11StoredProcs(ctx);
    case 11: return slide12Acid(ctx);
    case 12: return slide13RelationalAlgebra(ctx);
    case 13: return slide14Conclusion();
    default: return slide01Hero();
  }
}

// Dữ liệu đẩy sang cột 3D phía sau mỗi khi đổi câu SQL
export function get3DChartForQuery(qIdx) {
  const q = ALL_QUERIES[qIdx];
  if (!q) return [];
  if (q.num === 4) {
    return q.rows.map((r, i) => ({
      value: r.DoanhThu,
      max: 3800000,
      color: i === 2 ? 0xfbbf24 : 0xe6b87d,
    }));
  }
  if (q.num === 5) {
    return q.rows.map((r) => ({
      value: Math.min(r.LuongTon, 4500),
      max: 4500,
      color: r.TinhTrang === 'Hết' ? 0xf87171 : r.TinhTrang === 'Sắp hết' ? 0xfbbf24 : 0x34d399,
    }));
  }
  if (q.num === 8) {
    return q.rows.map((r) => ({
      value: r.DoanhThu,
      max: 2500000,
      color: r.DoanhThu === 0 ? 0xf87171 : 0x38bdf8,
    }));
  }
  if (q.num === 1 || q.num === 10) {
    return q.rows.slice(0, 12).map((r) => ({
      value: r.GiaBan,
      max: 70000,
      color: 0xe6b87d,
    }));
  }
  if (q.num === 2) {
    return q.rows.map((r) => ({
      value: r.DinhLuong,
      max: 60,
      color: 0x34d399,
    }));
  }
  if (q.num === 7) {
    return q.rows.map((r) => ({
      value: r.TongSoLy,
      max: 40,
      color: 0xfbbf24,
    }));
  }
  if (q.num === 9) {
    return q.rows.map((r) => ({
      value: r.TongTien,
      max: 700000,
      color: 0xe6b87d,
    }));
  }
  return q.rows.slice(0, 12).map((r, i) => ({
    value: r.TongTien || r.GiaBan || (i + 1) * 10,
    max: 650000,
    color: 0xd4a373,
  }));
}
