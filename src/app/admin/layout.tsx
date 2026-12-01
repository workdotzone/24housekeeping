import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getAdminSession } from "@/lib/adminAuth";
import AdminShell from "@/components/admin/AdminShell";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Admin Dashboard | 24housekeeping",
    template: "%s | 24housekeeping Admin",
  },
  robots: { index: false, follow: false },
};

export default async function AdminRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getAdminSession();

  return (
    <div className="fixed inset-0 z-[9999] min-h-screen w-full overflow-y-auto bg-neutral-50">
      <AdminShell
        session={
          session ? { name: session.name, email: session.email } : null
        }
      >
        {children}
      </AdminShell>
    </div>
  );
}