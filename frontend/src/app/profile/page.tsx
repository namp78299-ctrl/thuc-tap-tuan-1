import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getMe } from "@/lib/dummyjson";
import { ACCESS } from "@/lib/session";
import { logoutAction, refreshAction } from "../actions";

export default async function ProfilePage({ searchParams }: PageProps<"/profile">) {
  const { refreshed } = await searchParams;
  const accessToken = (await cookies()).get(ACCESS)?.value ?? "";
  const result = await getMe(accessToken);

  if (!result.ok) {
    if (result.status === 401) redirect("/login?expired=1");
    return (
      <>
        <h1>Không tải được thông tin</h1>
        <p className="error">{result.message}</p>
        <a href="/profile">Thử lại</a>
      </>
    );
  }

  const user = result.data;
  return (
    <>
      <h1>
        {user.firstName} {user.lastName}
      </h1>
      {refreshed && <p className="notice">Đã gia hạn token.</p>}
      <dl>
        <dt>Mã người dùng</dt>
        <dd>{user.id}</dd>
        <dt>Tên đăng nhập</dt>
        <dd>{user.username}</dd>
        <dt>Email</dt>
        <dd>{user.email}</dd>
        <dt>Giới tính</dt>
        <dd>{user.gender}</dd>
      </dl>
      <form action={refreshAction}>
        <button>Gia hạn token</button>
      </form>
      <form action={logoutAction}>
        <button className="secondary">Đăng xuất</button>
      </form>
    </>
  );
}
