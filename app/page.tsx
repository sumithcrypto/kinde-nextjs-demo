import Link from "next/link";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import {
  LoginLink,
  RegisterLink,
  LogoutLink,
} from "@kinde-oss/kinde-auth-nextjs/components";

const btn =
  "rounded-lg px-5 py-2.5 font-medium border border-gray-300 hover:bg-gray-100 hover:text-black";

export default async function Home() {
  const { isAuthenticated, getUser } = getKindeServerSession();
  const loggedIn = await isAuthenticated();
  const user = loggedIn ? await getUser() : null;

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold">Kinde + Next.js demo</h1>

      {loggedIn ? (
        <>
          <p>Signed in as {user?.email}</p>
          <div className="flex gap-4">
            <Link href="/dashboard" className={btn}>Go to dashboard</Link>
            <LogoutLink className={btn}>Log out</LogoutLink>
          </div>
        </>
      ) : (
        <>
          <p>Sign in to see the protected dashboard.</p>
          <div className="flex gap-4">
            <LoginLink className={btn}>Sign in</LoginLink>
            <RegisterLink className={btn}>Sign up</RegisterLink>
          </div>
        </>
      )}
    </main>
  );
}
