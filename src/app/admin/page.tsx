import Link from "next/link";
import { getServerSession } from "next-auth";
import AdminDashboard from "@/components/AdminDashboard";
import { authOptions } from "@/lib/auth";

export const metadata = {
  title: "Portfolio Admin",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return (
      <main className="min-h-screen grid place-items-center px-5">
        <div className="glass-strong rounded-3xl p-8 sm:p-10 max-w-md w-full text-center">
          <h1 className="font-display font-bold text-2xl mb-3">Portfolio Admin</h1>
          <p className="text-sm opacity-65 leading-relaxed mb-7">
            Sign in with the authorized GitHub account to manage projects and your resume.
          </p>
          <Link
            href="/api/auth/signin/github?callbackUrl=%2Fadmin"
            className="inline-flex rounded-full bg-primary text-white font-semibold text-sm px-6 py-3 hover:bg-primary-dark transition-colors"
          >
            Continue with GitHub
          </Link>
        </div>
      </main>
    );
  }

  return <AdminDashboard />;
}
