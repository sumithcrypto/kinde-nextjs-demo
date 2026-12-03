import Link from "next/link";
import { redirect } from "next/navigation";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";
import { LogoutLink } from "@kinde-oss/kinde-auth-nextjs/components";

export default async function Dashboard() {
  const { isAuthenticated, getUser } = getKindeServerSession();

  if (!(await isAuthenticated())) {
    redirect("/api/auth/login");
  }

  const user = await getUser();

  const rows: [string, string | null | undefined][] = [
    ["Name", [user?.given_name, user?.family_name].filter(Boolean).join(" ")],
    ["Email", user?.email],
    ["Kinde user ID", user?.id],
  ];

  return (
    <main className="max-w-xl mx-auto mt-20 p-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="opacity-70 mt-2">
        This page is protected. Only signed-in users can see it.
      </p>

      <table className="mt-6 w-full">
        <tbody>
          {rows.map(([label, value]) => (
            <tr key={label} className="border-b border-gray-700">
              <td className="py-3 opacity-70">{label}</td>
              <td className="py-3">{value || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex gap-4 mt-6">
        <Link href="/" className="rounded-lg px-4 py-2 border border-gray-500">← Home</Link>
        <LogoutLink className="rounded-lg px-4 py-2 border border-gray-500">Log out</LogoutLink>
      </div>
    </main>
  );
}
