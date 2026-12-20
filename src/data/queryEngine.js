import { DB_DATA } from './dbData.js';

// Định dạng tiền & số kiểu Việt Nam
export function fmtVND(val) {
  return Math.round(Number(val) || 0).toLocaleString('vi-VN') + ' đ';
}

export function fmtNum(val) {
  const n = Number(val) || 0;
  return Number.isInteger(n) ? n.toLocaleString('vi-VN') : n.toLocaleString('vi-VN', { maximumFractionDigits: 2 });
}

// Highlight T-SQL sạch, an toàn cho trình chiếu
export function highlightSQL(code) {
  const esc = code
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const tokens = [];
  let idx = 0;
  const store = (html) => {
    const key = `__TOK${idx++}__`;
    tokens.push([key, html]);
    return key;
  };

  let out = esc
    .replace(/(--[^\n]*)/g, (m) => store(`<span class="sql-cmt">${m}</span>`))
    .replace(/(N?'[^']*')/g, (m) => store(`<span class="sql-str">${m}</span>`));

  const keywords =
    /\b(CREATE|VIEW|AS|SELECT|FROM|JOIN|LEFT|INNER|ON|WHERE|GROUP|BY|ORDER|DESC|ASC|HAVING|CASE|WHEN|THEN|ELSE|END|AND|OR|IS|NULL|NOT|IN|EXISTS|INSERT|INTO|VALUES|UPDATE|SET|DELETE|TRIGGER|AFTER|BEGIN|PROCEDURE|TRANSACTION|ROLLBACK|COMMIT|DISTINCT|CAST|DECIMAL|INT|VARCHAR|NVARCHAR|NOCOUNT|GO)\b/gi;
  const funcs = /\b(ISNULL|SUM|COUNT|AVG|YEAR|MONTH|GETDATE)\b/gi;

  out = out
    .replace(keywords, '<span class="sql-kw">$1</span>')
    .replace(funcs, '<span class="sql-fn">$1</span>')
    .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="sql-num">$1</span>');

  for (const [k, v] of tokens) {
    out = out.replace(k, v);
  }
  return out;
}

// Tính toán View v_TongTienHoaDon trực tiếp từ DB_DATA thật
export function computeViewTongTien() {
  const banMap = Object.fromEntries(DB_DATA.BAN.map((b) => [b.MaBan, b]));
  const nvMap = Object.fromEntries(DB_DATA.NHANVIEN.map((n) => [n.MaNV, n]));
  const ctByHd = {};
  for (const ct of DB_DATA.CT_HOADON) {
    ctByHd[ct.MaHD] = (ctByHd[ct.MaHD] || 0) + ct.SoLuong * ct.DonGia;
  }
  return DB_DATA.HOADON.map((hd) => ({
    MaHD: hd.MaHD,
    MaBan: hd.MaBan,
    KhuVuc: banMap[hd.MaBan]?.KhuVuc || '',
    TenNhanVien: nvMap[hd.MaNV]?.HoTen || '',
    ThoiGian: hd.ThoiGian.replace('T', ' ').slice(0, 16),
    TrangThai: hd.TrangThai,
    TongTien: ctByHd[hd.MaHD] || 0,
  })).sort((a, b) => a.MaHD.localeCompare(b.MaHD));
}

// 10 câu truy vấn chuẩn xác từ báo cáo + kết quả tính trực tiếp từ DB_DATA
export function buildAllQueries() {
  const dmMap = Object.fromEntries(DB_DATA.DANHMUC.map((d) => [d.MaDM, d.TenDM]));
  const nlMap = Object.fromEntries(DB_DATA.NGUYENLIEU.map((n) => [n.MaNL, n]));
  const duMap = Object.fromEntries(DB_DATA.DOUONG.map((d) => [d.MaDU, d]));
  const hdMap = Object.fromEntries(DB_DATA.HOADON.map((h) => [h.MaHD, h]));
  const viewRows = computeViewTongTien();

  // Q1: Thực đơn
  const q1Rows = DB_DATA.DOUONG.map((d) => ({
    TenDU: d.TenDU,
    TenDM: dmMap[d.MaDM],
    GiaBan: d.GiaBan,
  })).sort((a, b) => a.TenDM.localeCompare(b.TenDM, 'vi') || a.GiaBan - b.GiaBan);

  // Q2: Công thức DU05
  const q2Rows = DB_DATA.CONGTHUC.filter((c) => c.MaDU === 'DU05')
    .sort((a, b) => a.MaNL.localeCompare(b.MaNL))
    .map((c) => ({
      TenNL: nlMap[c.MaNL].TenNL,
      DinhLuong: c.DinhLuong,
      DonViTinh: nlMap[c.MaNL].DonViTinh,
    }));

  // Q3: Tổng tiền từng hóa đơn
  const q3Rows = viewRows.map((v) => ({
    MaHD: v.MaHD,
    MaBan: v.MaBan,
    TenNhanVien: v.TenNhanVien,
    TrangThai: v.TrangThai,
    TongTien: v.TongTien,
  }));

  // Q4: Doanh thu theo tháng & năm (chỉ Đã thanh toán)
  const monthlyAcc = {};
  for (const ct of DB_DATA.CT_HOADON) {
    const hd = hdMap[ct.MaHD];
    if (hd.TrangThai !== 'Đã thanh toán') continue;
    const nam = Number(hd.ThoiGian.slice(0, 4));
    const thang = Number(hd.ThoiGian.slice(5, 7));
    const key = `${nam}-${String(thang).padStart(2, '0')}`;
    if (!monthlyAcc[key]) monthlyAcc[key] = { Nam: nam, Thang: thang, hds: new Set(), DoanhThu: 0 };
    monthlyAcc[key].hds.add(hd.MaHD);
    monthlyAcc[key].DoanhThu += ct.SoLuong * ct.DonGia;
  }
  const q4Rows = Object.keys(monthlyAcc)
    .sort()
    .map((k) => ({
      Nam: monthlyAcc[k].Nam,
      Thang: monthlyAcc[k].Thang,
      SoHoaDon: monthlyAcc[k].hds.size,
      DoanhThu: monthlyAcc[k].DoanhThu,
    }));

  // Q5: Tình trạng nguyên liệu bằng CASE
  const q5Rows = [...DB_DATA.NGUYENLIEU]
    .sort((a, b) => a.MaNL.localeCompare(b.MaNL))
    .map((n) => ({
      MaNL: n.MaNL,
      TenNL: n.TenNL,
      DonViTinh: n.DonViTinh,
      LuongTon: n.LuongTon,
      MucToiThieu: n.MucToiThieu,
      TinhTrang: n.LuongTon === 0 ? 'Hết' : n.LuongTon < n.MucToiThieu ? 'Sắp hết' : 'Đủ dùng',
    }));

  // Q6: Đồ uống chưa bán ly nào
  const soldSet = new Set(DB_DATA.CT_HOADON.map((c) => c.MaDU));
  const q6Rows = DB_DATA.DOUONG.filter((d) => !soldSet.has(d.MaDU))
    .sort((a, b) => a.MaDU.localeCompare(b.MaDU))
    .map((d) => ({ MaDU: d.MaDU, TenDU: d.TenDU, GiaBan: d.GiaBan }));

  // Q7: Đồ uống bán >= 30 ly trong tháng 11/2026
  const novAcc = {};
  for (const ct of DB_DATA.CT_HOADON) {
    const hd = hdMap[ct.MaHD];
    if (hd.TrangThai !== 'Đã thanh toán') continue;
    if (hd.ThoiGian.startsWith('2026-11')) {
      if (!novAcc[ct.MaDU]) novAcc[ct.MaDU] = { MaDU: ct.MaDU, TenDU: duMap[ct.MaDU].TenDU, TongSoLy: 0, DoanhThu: 0 };
      novAcc[ct.MaDU].TongSoLy += ct.SoLuong;
      novAcc[ct.MaDU].DoanhThu += ct.SoLuong * ct.DonGia;
    }
  }
  const q7Rows = Object.values(novAcc)
    .filter((r) => r.TongSoLy >= 30)
    .sort((a, b) => b.TongSoLy - a.TongSoLy);

  // Q8: Doanh thu từng nhân viên (kể cả NV06 = 0)
  const nvAcc = Object.fromEntries(
    DB_DATA.NHANVIEN.map((n) => [
      n.MaNV,
      { MaNV: n.MaNV, HoTen: n.HoTen, LoaiNV: n.LoaiNV, hds: new Set(), DoanhThu: 0 },
    ])
  );
  for (const hd of DB_DATA.HOADON) {
    if (hd.TrangThai !== 'Đã thanh toán') continue;
    nvAcc[hd.MaNV].hds.add(hd.MaHD);
  }
  for (const ct of DB_DATA.CT_HOADON) {
    const hd = hdMap[ct.MaHD];
    if (hd.TrangThai !== 'Đã thanh toán') continue;
    nvAcc[hd.MaNV].DoanhThu += ct.SoLuong * ct.DonGia;
  }
  const q8Rows = Object.values(nvAcc)
    .map((r) => ({
      MaNV: r.MaNV,
      HoTen: r.HoTen,
      LoaiNV: r.LoaiNV,
      SoHoaDonDaTT: r.hds.size,
      DoanhThu: r.DoanhThu,
    }))
    .sort((a, b) => b.DoanhThu - a.DoanhThu || a.MaNV.localeCompare(b.MaNV));

  // Q9: Hóa đơn có tổng tiền > mức trung bình (267,357.14)
  const avgHD = viewRows.reduce((s, r) => s + r.TongTien, 0) / viewRows.length;
  const q9Rows = viewRows
    .filter((r) => r.TongTien > avgHD)
    .sort((a, b) => b.TongTien - a.TongTien)
    .map((r) => ({
      MaHD: r.MaHD,
      MaBan: r.MaBan,
      TenNhanVien: r.TenNhanVien,
      TrangThai: r.TrangThai,
      TongTien: r.TongTien,
    }));

  // Q10: Đồ uống có giá bán > TB danh mục chứa nó
  const dmSum = {};
  const dmCnt = {};
  for (const d of DB_DATA.DOUONG) {
    dmSum[d.MaDM] = (dmSum[d.MaDM] || 0) + d.GiaBan;
    dmCnt[d.MaDM] = (dmCnt[d.MaDM] || 0) + 1;
  }
  const q10Rows = DB_DATA.DOUONG.filter((d) => d.GiaBan > dmSum[d.MaDM] / dmCnt[d.MaDM])
    .map((d) => ({
      MaDU: d.MaDU,
      TenDU: d.TenDU,
      TenDM: dmMap[d.MaDM],
      GiaBan: d.GiaBan,
      GiaTBDanhMuc: Math.round(dmSum[d.MaDM] / dmCnt[d.MaDM]),
    }))
    .sort((a, b) => a.TenDM.localeCompare(b.TenDM, 'vi') || b.GiaBan - a.GiaBan);

  return [
    {
      num: 1,
      shortTitle: 'Thực đơn (14 món)',
      title: 'Câu 1 · Thực đơn: đồ uống, danh mục & giá bán',
      badge: 'INNER JOIN · 14 dòng',
      ssmsImg: './assets/images/ssms-q1.png',
      sql: `SELECT du.TenDU, dm.TenDM, du.GiaBan\nFROM DOUONG du\nJOIN DANHMUC dm ON du.MaDM = dm.MaDM\nORDER BY dm.TenDM, du.GiaBan;`,
      explain: 'Kết bảng DOUONG với DANHMUC theo khóa ngoại MaDM, sắp xếp tăng dần theo danh mục và giá bán.',
      columns: ['TenDU', 'TenDM', 'GiaBan'],
      headers: ['Tên đồ uống', 'Danh mục', 'Giá bán'],
      rows: q1Rows,
      moneyCols: ['GiaBan'],
      chartMode: 'menu',
    },
    {
      num: 2,
      shortTitle: 'Công thức DU05',
      title: 'Câu 2 · Công thức pha chế món DU05 (Trà đào cam sả)',
      badge: 'JOIN + WHERE · 4 NL',
      ssmsImg: './assets/images/ssms-q2.png',
      sql: `SELECT nl.TenNL, ct.DinhLuong, nl.DonViTinh\nFROM CONGTHUC ct\nJOIN NGUYENLIEU nl ON ct.MaNL = nl.MaNL\nWHERE ct.MaDU = 'DU05'\nORDER BY nl.MaNL;`,
      explain: "Lọc công thức có MaDU = 'DU05' rồi kết với NGUYENLIEU theo MaNL, trả về đúng 4 nguyên liệu cấu thành.",
      columns: ['TenNL', 'DinhLuong', 'DonViTinh'],
      headers: ['Nguyên liệu', 'Định lượng', 'Đơn vị'],
      rows: q2Rows,
      moneyCols: [],
      chartMode: 'recipe',
    },
    {
      num: 3,
      shortTitle: 'Tổng tiền 28 HĐ',
      title: 'Câu 3 · Tổng tiền của từng hóa đơn (qua View)',
      badge: 'VIEW · 28 hóa đơn',
      ssmsImg: './assets/images/ssms-q3.png',
      sql: `SELECT MaHD, MaBan, TenNhanVien, TrangThai, TongTien\nFROM v_TongTienHoaDon\nORDER BY MaHD;`,
      explain: 'Tái sử dụng trực tiếp View v_TongTienHoaDon để liệt kê đủ 28 hóa đơn (HD01 → HD28), kể cả HD28 chưa gọi món (0 đ).',
      columns: ['MaHD', 'MaBan', 'TenNhanVien', 'TrangThai', 'TongTien'],
      headers: ['Mã HĐ', 'Bàn', 'Nhân viên', 'Trạng thái', 'Tổng tiền'],
      rows: q3Rows,
      moneyCols: ['TongTien'],
      chartMode: 'invoices',
    },
    {
      num: 4,
      shortTitle: 'Doanh thu tháng',
      title: 'Câu 4 · Doanh thu theo tháng & năm',
      badge: 'GROUP BY · 7.313.000 đ',
      ssmsImg: './assets/images/ssms-q4.png',
      sql: `SELECT YEAR(hd.ThoiGian) AS Nam, MONTH(hd.ThoiGian) AS Thang,\n       COUNT(DISTINCT hd.MaHD) AS SoHoaDon,\n       SUM(ct.SoLuong * ct.DonGia) AS DoanhThu\nFROM HOADON hd\nJOIN CT_HOADON ct ON hd.MaHD = ct.MaHD\nWHERE hd.TrangThai = N'Đã thanh toán'\nGROUP BY YEAR(hd.ThoiGian), MONTH(hd.ThoiGian)\nORDER BY Nam, Thang;`,
      explain: 'Chỉ tính hóa đơn Đã thanh toán theo đúng quy định nghiệp vụ: tổng 4 tháng đạt 7.313.000 đ, đỉnh điểm tháng 11/2026 (3.628.000 đ).',
      columns: ['Nam', 'Thang', 'SoHoaDon', 'DoanhThu'],
      headers: ['Năm', 'Tháng', 'Số HĐ', 'Doanh thu'],
      rows: q4Rows,
      moneyCols: ['DoanhThu'],
      chartMode: 'monthly',
    },
    {
      num: 5,
      shortTitle: 'Tồn kho (CASE)',
      title: 'Câu 5 · Tình trạng nguyên liệu bằng biểu thức CASE',
      badge: 'CASE WHEN · 12 NL',
      ssmsImg: './assets/images/ssms-q5.png',
      sql: `SELECT MaNL, TenNL, DonViTinh, LuongTon, MucToiThieu,\n  CASE\n    WHEN LuongTon = 0 THEN N'Hết'\n    WHEN LuongTon < MucToiThieu THEN N'Sắp hết'\n    ELSE N'Đủ dùng'\n  END AS TinhTrang\nFROM NGUYENLIEU ORDER BY MaNL;`,
      explain: 'Kiểm tra LuongTon = 0 trước rồi mới xét < MucToiThieu: phân loại đúng 1 Hết (NL11), 2 Sắp hết (NL06, NL12) và 9 Đủ dùng.',
      columns: ['MaNL', 'TenNL', 'LuongTon', 'MucToiThieu', 'TinhTrang'],
      headers: ['Mã', 'Nguyên liệu', 'Lượng tồn', 'Mức tối thiểu', 'Tình trạng'],
      rows: q5Rows,
      moneyCols: [],
      chartMode: 'inventory',
    },
    {
      num: 6,
      shortTitle: 'Món chưa bán',
      title: 'Câu 6 · Các đồ uống chưa bán được ly nào',
      badge: 'LEFT JOIN IS NULL · 2 món',
      ssmsImg: './assets/images/ssms-q6.png',
      sql: `SELECT du.MaDU, du.TenDU, du.GiaBan\nFROM DOUONG du\nLEFT JOIN CT_HOADON ct ON du.MaDU = ct.MaDU\nWHERE ct.MaDU IS NULL\nORDER BY du.MaDU;`,
      explain: 'Phép kết ngoài trái LEFT JOIN lọc ct.MaDU IS NULL tìm đúng 2 món chưa xuất hiện trong hóa đơn nào: DU11 & DU14.',
      columns: ['MaDU', 'TenDU', 'GiaBan'],
      headers: ['Mã ĐU', 'Tên đồ uống', 'Giá bán'],
      rows: q6Rows,
      moneyCols: ['GiaBan'],
      chartMode: 'unsold',
    },
    {
      num: 7,
      shortTitle: 'Bán ≥ 30 ly (T11)',
      title: 'Câu 7 · Đồ uống bán từ 30 ly trở lên trong tháng 11/2026',
      badge: 'HAVING >= 30 · 2 món',
      ssmsImg: './assets/images/ssms-q7.png',
      sql: `SELECT du.MaDU, du.TenDU,\n       SUM(ct.SoLuong) AS TongSoLy,\n       SUM(ct.SoLuong * ct.DonGia) AS DoanhThu\nFROM DOUONG du\nJOIN CT_HOADON ct ON du.MaDU = ct.MaDU\nJOIN HOADON hd ON ct.MaHD = hd.MaHD\nWHERE hd.TrangThai = N'Đã thanh toán'\n  AND MONTH(hd.ThoiGian) = 11 AND YEAR(hd.ThoiGian) = 2026\nGROUP BY du.MaDU, du.TenDU\nHAVING SUM(ct.SoLuong) >= 30\nORDER BY TongSoLy DESC;`,
      explain: 'Lọc hóa đơn Đã thanh toán tháng 11/2026, gom nhóm và lọc HAVING >= 30: Cà phê sữa đá (35 ly) & Trà đào cam sả (32 ly).',
      columns: ['MaDU', 'TenDU', 'TongSoLy', 'DoanhThu'],
      headers: ['Mã ĐU', 'Tên đồ uống', 'Tổng số ly', 'Doanh thu'],
      rows: q7Rows,
      moneyCols: ['DoanhThu'],
      chartMode: 'top30',
    },
    {
      num: 8,
      shortTitle: 'Doanh thu NV',
      title: 'Câu 8 · Doanh thu từng nhân viên (kể cả chưa lập HĐ)',
      badge: 'LEFT JOIN ON · 6 NV',
      ssmsImg: './assets/images/ssms-q8.png',
      sql: `SELECT nv.MaNV, nv.HoTen, nv.LoaiNV,\n       COUNT(DISTINCT hd.MaHD) AS SoHoaDonDaTT,\n       ISNULL(SUM(ct.SoLuong * ct.DonGia), 0) AS DoanhThu\nFROM NHANVIEN nv\nLEFT JOIN HOADON hd ON nv.MaNV = hd.MaNV\n      AND hd.TrangThai = N'Đã thanh toán'\nLEFT JOIN CT_HOADON ct ON hd.MaHD = ct.MaHD\nGROUP BY nv.MaNV, nv.HoTen, nv.LoaiNV\nORDER BY DoanhThu DESC, nv.MaNV;`,
      explain: "Đặt điều kiện TrangThai = N'Đã thanh toán' trong mệnh đề ON giữ nguyên NV06 (Vũ Khánh Linh = 0 đ). Tổng 6 NV khớp 7.313.000 đ!",
      columns: ['MaNV', 'HoTen', 'LoaiNV', 'SoHoaDonDaTT', 'DoanhThu'],
      headers: ['Mã NV', 'Họ tên', 'Loại NV', 'HĐ Đã TT', 'Doanh thu'],
      rows: q8Rows,
      moneyCols: ['DoanhThu'],
      chartMode: 'staff',
    },
    {
      num: 9,
      shortTitle: 'HĐ > Trung bình',
      title: 'Câu 9 · Hóa đơn có tổng tiền cao hơn trung bình (267.357 đ)',
      badge: 'SUBQUERY AVG · 11 HĐ',
      ssmsImg: './assets/images/ssms-q9.png',
      sql: `SELECT MaHD, MaBan, TenNhanVien, TrangThai, TongTien\nFROM v_TongTienHoaDon\nWHERE TongTien > (\n  SELECT AVG(CAST(TongTien AS DECIMAL(18, 2)))\n  FROM v_TongTienHoaDon\n)\nORDER BY TongTien DESC;`,
      explain: 'Ép kiểu DECIMAL để giữ chính xác giá trị trung bình 28 hóa đơn = 267.357,14 đ → lọc được 11 hóa đơn vượt mức này.',
      columns: ['MaHD', 'MaBan', 'TenNhanVien', 'TrangThai', 'TongTien'],
      headers: ['Mã HĐ', 'Bàn', 'Nhân viên', 'Trạng thái', 'Tổng tiền'],
      rows: q9Rows,
      moneyCols: ['TongTien'],
      chartMode: 'aboveAvg',
    },
    {
      num: 10,
      shortTitle: 'Giá > TB danh mục',
      title: 'Câu 10 · Đồ uống có giá cao hơn TB danh mục chứa nó',
      badge: 'CORRELATED SUBQUERY · 6 món',
      ssmsImg: './assets/images/ssms-q10.png',
      sql: `SELECT du.MaDU, du.TenDU, dm.TenDM, du.GiaBan\nFROM DOUONG du\nJOIN DANHMUC dm ON du.MaDM = dm.MaDM\nWHERE du.GiaBan > (\n  SELECT AVG(CAST(du2.GiaBan AS DECIMAL(12, 2)))\n  FROM DOUONG du2\n  WHERE du2.MaDM = du.MaDM\n)\nORDER BY dm.TenDM, du.GiaBan DESC;`,
      explain: 'Truy vấn con tương quan (du2.MaDM = du.MaDM) tính TB từng danh mục (Cà phê 38.5k, Đá xay 58.3k, Nước ép 45k, Trà 46k) → chọn 6 món.',
      columns: ['MaDU', 'TenDU', 'TenDM', 'GiaBan', 'GiaTBDanhMuc'],
      headers: ['Mã ĐU', 'Tên đồ uống', 'Danh mục', 'Giá bán', 'TB danh mục'],
      rows: q10Rows,
      moneyCols: ['GiaBan', 'GiaTBDanhMuc'],
      chartMode: 'correlated',
    },
  ];
}

// Stored Procedure sp_DoUongBanChay(@Thang, @Nam)
export function runSpDoUongBanChay(thang, nam = 2026) {
  const duMap = Object.fromEntries(DB_DATA.DOUONG.map((d) => [d.MaDU, d.TenDU]));
  const hdMap = Object.fromEntries(DB_DATA.HOADON.map((h) => [h.MaHD, h]));
  const prefix = `${nam}-${String(thang).padStart(2, '0')}`;
  const acc = {};
  for (const ct of DB_DATA.CT_HOADON) {
    const hd = hdMap[ct.MaHD];
    if (hd.TrangThai !== 'Đã thanh toán' || !hd.ThoiGian.startsWith(prefix)) continue;
    if (!acc[ct.MaDU]) acc[ct.MaDU] = { MaDU: ct.MaDU, TenDU: duMap[ct.MaDU], TongSoLy: 0, DoanhThu: 0 };
    acc[ct.MaDU].TongSoLy += ct.SoLuong;
    acc[ct.MaDU].DoanhThu += ct.SoLuong * ct.DonGia;
  }
  return Object.values(acc).sort((a, b) => b.TongSoLy - a.TongSoLy || b.DoanhThu - a.DoanhThu);
}

// Stored Procedure sp_ThanhToan(@MaHD) mô phỏng chính xác 3 trường hợp HD26, HD28, HD01
export const SP_THANHTOAN_CASES = {
  HD26: {
    maHD: 'HD26',
    maBan: 'B01',
    nv: 'NV03 - Phạm Minh Tuấn',
    beforeStatus: 'Đang phục vụ',
    itemCount: 2,
    total: 115000,
    affected: 1,
    afterStatus: 'Đã thanh toán',
    resultTone: 'success',
    reason: 'Thỏa mãn đủ 2 điều kiện: TrangThai = Đang phục vụ AND EXISTS (2 dòng chi tiết trong CT_HOADON) → Cập nhật thành công!',
  },
  HD28: {
    maHD: 'HD28',
    maBan: 'B03',
    nv: 'NV05 - Hoàng Đức Nam',
    beforeStatus: 'Đang phục vụ',
    itemCount: 0,
    total: 0,
    affected: 0,
    afterStatus: 'Đang phục vụ',
    resultTone: 'warning',
    reason: 'Không thỏa điều kiện EXISTS(CT_HOADON) vì hóa đơn mới mở chưa có món nào → 0 rows affected, giữ nguyên trạng thái.',
  },
  HD01: {
    maHD: 'HD01',
    maBan: 'B01',
    nv: 'NV03 - Phạm Minh Tuấn',
    beforeStatus: 'Đã thanh toán',
    itemCount: 2,
    total: 124000,
    affected: 0,
    afterStatus: 'Đã thanh toán',
    resultTone: 'warning',
    reason: "Hóa đơn đã có TrangThai = N'Đã thanh toán' trước đó → không khớp WHERE → 0 rows affected (idempotent an toàn).",
  },
};
