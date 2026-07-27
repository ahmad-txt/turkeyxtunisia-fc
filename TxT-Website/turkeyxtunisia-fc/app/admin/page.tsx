import { isAdminSession } from "@/lib/session";
import { getVpgData } from "@/lib/vpg";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const loggedIn = isAdminSession();

  if (!loggedIn) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-24">
        <AdminLogin />
      </section>
    );
  }

  const data = await getVpgData();
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <AdminDashboard initialData={data} />
    </section>
  );
}
