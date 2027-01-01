// Lưu token trong cookie httpOnly: trình duyệt tự gửi kèm,
// nhưng JavaScript trên trang không đọc được nên khó bị đánh cắp.
import { cookies } from "next/headers";
import { TOKEN_MINUTES, type Tokens } from "./dummyjson";

export const ACCESS = "accessToken";
export const REFRESH = "refreshToken";

const base = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
};

export const accessOptions = { ...base, maxAge: TOKEN_MINUTES * 60 };
export const refreshOptions = { ...base, maxAge: 7 * 24 * 60 * 60 };

export async function saveSession(tokens: Tokens) {
  const store = await cookies();
  store.set(ACCESS, tokens.accessToken, accessOptions);
  store.set(REFRESH, tokens.refreshToken, refreshOptions);
}

export async function clearSession() {
  const store = await cookies();
  store.delete(ACCESS);
  store.delete(REFRESH);
}
