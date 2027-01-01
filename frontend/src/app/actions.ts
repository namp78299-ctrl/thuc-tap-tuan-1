"use server";
// Server Action: các hàm chạy trên máy chủ, được gọi từ form.
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { login, refresh } from "@/lib/dummyjson";
import { REFRESH, clearSession, saveSession } from "@/lib/session";

export type LoginState = { error?: string; username?: string };

export async function loginAction(_prev: LoginState, form: FormData): Promise<LoginState> {
  const username = String(form.get("username") ?? "").trim();
  const password = String(form.get("password") ?? "");

  if (!username || !password) {
    return { error: "Vui lòng nhập tên đăng nhập và mật khẩu.", username };
  }

  const result = await login(username, password);
  if (!result.ok) {
    const error =
      result.status === 400
        ? "Tên đăng nhập hoặc mật khẩu không đúng."
        : `Không đăng nhập được: ${result.message}`;
    return { error, username };
  }

  await saveSession(result.data);
  redirect("/profile");
}

export async function refreshAction() {
  const refreshToken = (await cookies()).get(REFRESH)?.value;
  const result = refreshToken ? await refresh(refreshToken) : null;

  if (!result?.ok) {
    await clearSession();
    redirect("/login?expired=1");
  }

  await saveSession(result.data);
  redirect("/profile?refreshed=1");
}

export async function logoutAction() {
  await clearSession();
  redirect("/login");
}
