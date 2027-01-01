"use client";

import { useActionState } from "react";
import { loginAction, type LoginState } from "../actions";

const initialState: LoginState = {};

export function LoginForm() {
  const [state, action, pending] = useActionState(loginAction, initialState);

  return (
    <form action={action}>
      <label htmlFor="username">Tên đăng nhập</label>
      <input id="username" name="username" autoComplete="username" defaultValue={state.username} />

      <label htmlFor="password">Mật khẩu</label>
      <input id="password" name="password" type="password" autoComplete="current-password" />

      {state.error && (
        <p className="error" role="alert">
          {state.error}
        </p>
      )}

      <button disabled={pending}>{pending ? "Đang đăng nhập…" : "Đăng nhập"}</button>
    </form>
  );
}
