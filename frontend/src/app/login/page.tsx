import { LoginForm } from "./login-form";

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const { expired } = await searchParams;

  return (
    <>
      <h1>Đăng nhập</h1>
      {expired && <p className="notice">Phiên đã hết hạn, vui lòng đăng nhập lại.</p>}
      <LoginForm />
      <p className="hint">
        Lấy tài khoản thử trong{" "}
        <a href="https://dummyjson.com/docs/auth" target="_blank" rel="noreferrer">
          tài liệu Auth của DummyJSON
        </a>
        .
      </p>
    </>
  );
}
