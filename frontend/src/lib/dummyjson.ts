// Các hàm gọi API Auth của DummyJSON.
// Tài liệu: https://dummyjson.com/docs/auth

const API_URL = process.env.DUMMYJSON_URL || "https://dummyjson.com";

export const TOKEN_MINUTES = 30;

export type Tokens = { accessToken: string; refreshToken: string };

export type User = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
};

export type Result<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; message: string };

async function request<T>(path: string, options: RequestInit): Promise<Result<T>> {
  try {
    const res = await fetch(API_URL + path, { ...options, cache: "no-store" });
    const body = await res.json();
    if (!res.ok) {
      return { ok: false, status: res.status, message: body.message ?? "Lỗi không xác định" };
    }
    return { ok: true, data: body };
  } catch {
    // status 0: không kết nối được, hoặc phản hồi không phải JSON.
    return { ok: false, status: 0, message: "Không kết nối được tới máy chủ" };
  }
}

function postJson(body: object): RequestInit {
  return {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  };
}

// 1. Đăng nhập: gửi username + password, nhận accessToken + refreshToken.
export function login(username: string, password: string) {
  return request<User & Tokens>(
    "/auth/login",
    postJson({ username, password, expiresInMins: TOKEN_MINUTES }),
  );
}

// 2. Lấy người dùng hiện tại: gửi accessToken trong header Authorization.
export function getMe(accessToken: string) {
  return request<User>("/auth/me", {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
}

// 3. Gia hạn phiên: gửi refreshToken, nhận cặp token mới.
export function refresh(refreshToken: string) {
  return request<Tokens>(
    "/auth/refresh",
    postJson({ refreshToken, expiresInMins: TOKEN_MINUTES }),
  );
}
