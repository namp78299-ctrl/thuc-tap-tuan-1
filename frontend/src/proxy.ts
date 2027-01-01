// Chạy trước khi mở trang /profile.
// - Còn accessToken: cho vào.
// - Hết accessToken nhưng còn refreshToken: tự gia hạn rồi cho vào.
// - Không gia hạn được: chuyển về trang đăng nhập.
import { NextResponse, type NextRequest } from "next/server";
import { refresh } from "@/lib/dummyjson";
import { ACCESS, REFRESH, accessOptions, refreshOptions } from "@/lib/session";

export async function proxy(request: NextRequest) {
  if (request.cookies.has(ACCESS)) return NextResponse.next();

  const refreshToken = request.cookies.get(REFRESH)?.value;
  if (!refreshToken) return NextResponse.redirect(new URL("/login", request.url));

  const result = await refresh(refreshToken);
  if (!result.ok) {
    const response = NextResponse.redirect(new URL("/login?expired=1", request.url));
    // Chỉ xóa phiên khi máy chủ từ chối token, không xóa khi mất mạng.
    if (result.status === 401 || result.status === 403) response.cookies.delete(REFRESH);
    return response;
  }

  // Ghi token mới vào request (để trang đọc ngay) và response (để trình duyệt lưu).
  const { accessToken, refreshToken: newRefreshToken } = result.data;
  request.cookies.set(ACCESS, accessToken);
  request.cookies.set(REFRESH, newRefreshToken);
  const response = NextResponse.next({ request });
  response.cookies.set(ACCESS, accessToken, accessOptions);
  response.cookies.set(REFRESH, newRefreshToken, refreshOptions);
  return response;
}

export const config = { matcher: "/profile" };
