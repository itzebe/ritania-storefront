import type { Metadata } from "next";
import { adminConfigured, isAdmin } from "@/lib/auth";
import { canWrite } from "@/lib/storage";
import { AdminLogin } from "@/components/admin-login";
import { AdminApp } from "@/components/admin-app";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Product manager",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const signedIn = await isAdmin();
  return signedIn ? <AdminApp writable={canWrite} /> : <AdminLogin configured={adminConfigured()} />;
}
