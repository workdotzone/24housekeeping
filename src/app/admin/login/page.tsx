import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { FiShield } from "react-icons/fi";
import { connectMongo } from "@/lib/mongodb";
import AdminUser from "@/models/AdminUser";
import { getAdminSession } from "@/lib/adminAuth";
import LoginForm from "@/components/admin/LoginForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin Login | 24 Housekeeping",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin");
  }

  await connectMongo();
  const adminCount = await AdminUser.countDocuments();
  const hasAdmin = adminCount > 0;

  return (
    <main className="flex min-h-screen items-center justify-center bg-brand-sky-light/60 px-4 py-12">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-brand-navy/15 bg-white shadow-xl">
        <div className="border-b border-neutral-100 bg-white px-6 pt-7 pb-5 text-center">
          <Link
            href="/"
            aria-label="24 Housekeeping home"
            className="inline-block"
          >
            <Image
              src="/logo.png"
              alt="24 Housekeeping"
              width={220}
              height={66}
              priority
              className="mx-auto h-14 w-auto object-contain"
            />
          </Link>

          <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-brand-light px-3 py-1 text-xs font-bold text-brand-primary">
            <FiShield className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {hasAdmin ? "Protected Admin Portal" : "One-Time Master Setup"}
            </span>
          </div>

          <h1 className="mt-2.5 text-xl font-extrabold text-brand-navy">
            {hasAdmin
              ? "Sign in to 24 Housekeeping CMS"
              : "Create Master Admin Account"}
          </h1>

          <p className="mt-1 text-xs text-neutral-500">
            {hasAdmin
              ? "Manage leads, services, locations, FAQs & reviews"
              : "Stored securely in MongoDB — zero passwords in .env"}
          </p>
        </div>

        <div className="p-6 sm:p-7">
          <LoginForm hasAdmin={hasAdmin} />
          <div className="mt-5 text-center">
            <Link
              href="/"
              className="text-xs font-semibold text-neutral-500 hover:text-brand-navy"
            >
              ← Back to 24housekeeping.com
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}