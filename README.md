# ZWTL Platform — Mockup (HTML only)

Bản không cần build của `MockupWNPrApp`. Toàn bộ app nằm trong **một file `index.html`**.

## Chạy
Double-click `index.html` (hoặc kéo vào trình duyệt). Không cần Node/npm.
Cần có internet vì React, React Router, Babel và font Fredoka được tải từ CDN.

Sửa giao diện hoặc dữ liệu thì sửa trực tiếp trong `index.html` (dữ liệu mẫu nằm ở khối `data/mockData.js`) rồi tải lại trang.

## Ngôn ngữ (English / Malay / Thai)
Chọn ở ô **Prefer Language** trong trang Profile (`#/app/settings`); toàn bộ app đổi ngôn ngữ ngay và được nhớ qua `localStorage`.
Từ điển nằm trong khối `i18n` ở đầu script (key = câu tiếng Anh gốc → `[Malay, Thai]`). Thêm chữ mới trên giao diện thì thêm một dòng vào từ điển;
chữ không có trong từ điển sẽ giữ nguyên tiếng Anh. Tên riêng, mã ID, địa danh không dịch.

## Routes
`#/`, `#/app/home`, `#/app/performance`, `#/app/visits`, `#/app/visits/:id`, `#/app/home/request-visit`,
`#/app/treatment`, `#/app/treatment/inform`, `#/app/treatment/inform/internal|external`,
`#/app/certificates`, `#/app/certificates/request`, `#/app/settings` (Profile information — mở bằng nút user ở cuối sidebar)
