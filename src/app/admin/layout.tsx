import type { ReactNode } from "react";
import { getAdminSession } from "@/lib/adminAuth";
import AdminSidebar from "@/components/admin/AdminSidebar";

export const dynamic = "force-dynamic";

export default async function AdminRootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getAdminSession();

  if (!session) {
    return (
      <div className="fixed inset-0 z-[9999] min-h-screen w-full overflow-y-auto bg-neutral-50">
        {children}
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[9999] flex min-h-screen w-full flex-col overflow-y-auto bg-neutral-50 lg:flex-row">
      <AdminSidebar adminName={session.name} adminEmail={session.email} />
      <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-8 sm:py-8">
        {children}
      </main>
    </div>
  );
}