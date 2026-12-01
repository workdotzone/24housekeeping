"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";

interface AdminSessionInfo {
  name: string;
  email: string;
}

export default function AdminShell({
  session,
  children,
}: {
  session: AdminSessionInfo | null;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/admin/login";

  useEffect(() => {
    if (!isLoginPage && !session) {
      router.replace("/admin/login");
    }
  }, [isLoginPage, session, router]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (!session) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-neutral-50 text-sm font-semibold text-neutral-600">
        Redirecting to Admin Login...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-neutral-50 lg:flex-row">
      <AdminSidebar adminName={session.name} adminEmail={session.email} />
      <main className="min-w-0 flex-1 px-4 py-6 sm:px-8 sm:py-8">
        {children}
      </main>
    </div>
  );
}