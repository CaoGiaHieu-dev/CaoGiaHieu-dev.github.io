# Cao Gia Hiếu – Senior Flutter Developer

Trang portfolio cá nhân, nội dung lấy từ CV: **<https://caogiahieu-dev.github.io>**

Angular 21 (standalone, zoneless), CSS thuần, song ngữ Việt/Anh, giao diện sáng/tối theo hệ thống.

## Chạy thử

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # dist/caogiahieu-dev-portfolio/browser
```

## Cập nhật nội dung khi CV thay đổi

1. Chép đè file PDF mới lên `public/assets/CV_Cao_Gia_Hieu_Mobile_Developer.pdf` (giữ nguyên tên để link cũ vẫn chạy).
2. Sửa `src/app/portfolio-data.ts`. Toàn bộ nội dung CV nằm ở đây, mỗi đoạn có bản `vi` và `en`.
3. Nếu đổi chức danh hoặc tóm tắt, sửa thêm các thẻ meta và JSON-LD trong `src/index.html`, cùng ảnh chia sẻ `public/og-image.png`.

## Cấu trúc

| File trong `src/app` | Phần trên trang |
| --- | --- |
| `header.ts` | Cột trái: tên, menu, nút CV, ngôn ngữ, sáng/tối |
| `about.ts` | Giới thiệu và các con số chính |
| `experience.ts`, `project-entry.ts`, `chips.ts` | Kinh nghiệm |
| `projects.ts` | Dự án cá nhân và freelance |
| `open-source.ts` | Package và PR đã merge |
| `skills.ts`, `contact.ts` | Kỹ năng, học vấn, liên hệ |
| `translation.ts`, `theme.ts` | Ngôn ngữ và giao diện sáng/tối |

## Deploy

Push lên `main`: workflow `.github/workflows/deploy.yml` tự build và đưa lên GitHub Pages (Settings → Pages → Source: **GitHub Actions**).
