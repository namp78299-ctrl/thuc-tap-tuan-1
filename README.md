# Thực tập tuần 1 – Mức 1

Làm quen NestJS, Next.js và thực hành luồng xác thực (Auth) với [DummyJSON](https://dummyjson.com/docs/auth).

| Thư mục | Công nghệ | Nội dung | Địa chỉ |
|---|---|---|---|
| `frontend/` | Next.js | Đăng nhập, xem thông tin, gia hạn token, đăng xuất | http://localhost:3000 |
| `backend/` | NestJS | Dự án mẫu, trả về "Hello World!" | http://localhost:3001 |

Tuần này hai phần chạy độc lập: frontend gọi thẳng DummyJSON, chưa gọi backend.

## Cách chạy

Cần Node.js 22.12 trở lên. Mở hai cửa sổ terminal tại thư mục này.

```powershell
cd frontend
npm install
npm run dev
```

```powershell
cd backend
npm install
npm run start:dev
```

Tài khoản thử lấy trong [tài liệu Auth của DummyJSON](https://dummyjson.com/docs/auth).

## Luồng Auth

1. Người dùng gửi tên đăng nhập và mật khẩu → `POST /auth/login`.
2. DummyJSON trả về `accessToken` (dùng 30 phút) và `refreshToken`. Ứng dụng lưu cả hai vào cookie httpOnly.
3. Trang hồ sơ gửi `accessToken` trong header `Authorization: Bearer …` → `GET /auth/me`.
4. Khi `accessToken` hết hạn, ứng dụng gửi `refreshToken` → `POST /auth/refresh` để lấy cặp token mới.
5. Nếu không gia hạn được, người dùng quay về trang đăng nhập.

| Trường hợp | DummyJSON trả về | Ứng dụng xử lý |
|---|---|---|
| Sai tài khoản hoặc mật khẩu | 400 | Báo lỗi trên form |
| Thiếu hoặc sai `accessToken` | 401 | Về trang đăng nhập |
| Sai `refreshToken` | 403 | Xóa phiên, về trang đăng nhập |

## Nên đọc code theo thứ tự

**Frontend** (`frontend/src`)

1. `lib/dummyjson.ts`: ba hàm gọi API.
2. `app/login/login-form.tsx`: form đăng nhập.
3. `app/actions.ts`: xử lý đăng nhập, gia hạn, đăng xuất.
4. `lib/session.ts`: lưu và xóa token trong cookie.
5. `app/profile/page.tsx`: trang thông tin người dùng.
6. `proxy.ts`: chặn trang hồ sơ khi chưa đăng nhập và tự gia hạn.

**Backend** (`backend/src`)

1. `main.ts`: khởi động ứng dụng.
2. `app.module.ts`: khai báo các thành phần.
3. `app.controller.ts`: nhận request.
4. `app.service.ts`: xử lý nghiệp vụ.

## Quy ước Git

- Nhánh chính: `main`. Mỗi việc làm trên một nhánh riêng, ví dụ `feature/ten-viec`, xong thì merge vào `main`.
- Commit ngắn gọn, nói rõ đã làm gì, ví dụ `feat: thêm form đăng nhập`, `fix: sửa thông báo lỗi`.
- Không commit mật khẩu, token hoặc file `.env`.
