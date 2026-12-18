import { cookies } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import AdminLoginForm from "@/components/admin-login-form";
import { ADMIN_COOKIE, verifyAdminSession } from "@/lib/admin-session";

export const metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export default async function AdminAccessPage() {
  const secret = process.env.ZYMORE_ADMIN_KEY;
  const session = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (verifyAdminSession(session, secret)) {
    redirect("/control-panel-zymore");
  }

  const missingKeyInDev = process.env.NODE_ENV !== "production" && !secret;

  return (
    <main className="admin-login-page">
      <div className="admin-login-card">
        <p className="eyebrow">Zymore · Control Panel</p>
        <h1>Admin sign in</h1>
        <p>Enter your private admin key to open the article and content manager.</p>
        {missingKeyInDev ? (
          <p className="contact-status error">
            Local setup: set <code>ZYMORE_ADMIN_KEY</code> in <code>.env.local</code> and restart the server to sign in.
          </p>
        ) : null}
        <AdminLoginForm />
        <p className="founder-back-link">
          <Link href="/">&larr; Back to Zymore</Link>
        </p>
      </div>
    </main>
  );
}
