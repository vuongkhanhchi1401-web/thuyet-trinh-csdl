# Thuyết trình CSDL – Quản lý quán cà phê

Website thuyết trình Đề 12 của Nhóm 4, sử dụng Vite và Three.js. Nội dung gồm mô hình cơ sở dữ liệu, truy vấn SQL và mô hình 3D tương tác.

## Chạy trên máy

Cài Node.js 20.19+ hoặc 22.12+, sau đó chạy trong thư mục dự án.

```bash
npm ci
npm run dev
```

Mở địa chỉ được Vite hiển thị, mặc định là `http://localhost:5173`.

## Bản dựng

```bash
npm run build
npm run preview
```

Bản dựng nằm trong `dist/`. Trên Windows có thể dùng `MO_THUYET_TRINH.bat` để mở bản dựng sau khi đã build.

## Cấu trúc

- `src/` chứa mã giao diện, nội dung và mô hình 3D.
- `public/` chứa hình ảnh tĩnh.
- `index.html` là trang đầu vào của Vite.

## Kiểm thử trước khi triển khai

```bash
npx playwright install chromium
npm test
```

Playwright dựng bản production và mở website ở đường dẫn con giống GitHub Pages. Các ca kiểm thử kiểm tra 14 slide, điều hướng, giao diện sáng và tối, ghi chú, chế độ 3D, truy vấn, mô phỏng và ảnh minh họa, cùng màn hình hẹp.

GitHub Actions chạy kiểm thử trước khi triển khai lên Pages. Nếu kiểm thử thất bại, bản mới sẽ chưa được triển khai.
