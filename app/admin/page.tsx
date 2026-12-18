import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ADMIN_COOKIE, verifyAdminSession } from "@/lib/admin-session";

export const metadata = {
  title: "Admin Redirect",
  robots: { index: false, follow: false },
};

export default async function AdminRedirectPage() {
  const secret = process.env.ZYMORE_ADMIN_KEY;
  const session = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (verifyAdminSession(session, secret)) {
    redirect("/control-panel-zymore");
  }
  redirect("/admin-access");
}
