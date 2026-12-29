import { connection } from "next/server";
import Link from "next/link";
import { redirect } from "next/navigation";
import { verifyAdmin } from "@/lib/supabase/admin";
import { createAdminClient } from "@/lib/supabase/service-role";

type ServiceRequest = {
  id: string;
  service_type: string;
  project_title: string | null;
  status: string;
  created_at: string;
};

export default async function AdminDashboard() {
  await connection();

  const { authorized, user } = await verifyAdmin();
  if (!authorized || !user) {
    redirect("/klyro-pw/login");
  }

  const client = createAdminClient();
  const [
    { count: projectCount, error: projectError },
    { count: requestCount, error: requestError },
    { count: pendingCount, error: pendingError },
    { count: adminCount, error: adminError },
    { data: requests, error: requestsError },
  ] = await Promise.all([
    client.from("research_projects").select("*", { count: "exact", head: true }),
    client.from("service_requests").select("*", { count: "exact", head: true }),
    client.from("service_requests").select("*", { count: "exact", head: true }).eq("status", "Pending"),
    client.from("admin_users").select("*", { count: "exact", head: true }),
    client.from("service_requests").select("id, service_type, project_title, status, created_at").order("created_at", { ascending: false }).limit(5),
  ]);

  const stats = [
    { label: "Research projects", value: projectCount ?? 0, icon: "📚" },
    { label: "Service requests", value: requestCount ?? 0, icon: "📝" },
    { label: "Pending requests", value: pendingCount ?? 0, icon: "⏳" },
    { label: "Admin accounts", value: adminCount ?? 0, icon: "👤" },
  ];

  const errors = [
  projectError && `Projects: ${projectError.message}`,
  requestError && `Requests: ${requestError.message}`,
  pendingError && `Pending: ${pendingError.message}`,
  adminError && `Admins: ${adminError.message}`,
  requestsError && `Recent requests: ${requestsError.message}`,
].filter(Boolean);

const hasError = errors.length > 0;

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[#f5f5f0] text-[#252b30]">
      <header className="border-b border-[#e7e4dc] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
          <Link href="/klyro-pw" className="text-xl font-black text-[#102c24]">
            KLYRO <span className="text-[#d6ad60]">PW</span>
            <span className="ml-2 text-xs font-bold text-slate-400">ADMIN</span>
          </Link>

          <Link
            href="/klyro-pw/dashboard"
            className="rounded-xl border border-[#102c24] px-4 py-2 text-sm font-bold text-[#102c24] hover:bg-[#102c24] hover:text-white"
          >
            Student area
          </Link>
        </div>
      </header>

      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="rounded-3xl bg-[#102c24] p-6 text-white sm:p-9">
          <p className="text-sm font-bold uppercase tracking-widest text-[#d6ad60]">
            Administrator workspace
          </p>

          <h1 className="mt-3 break-words text-3xl font-black sm:text-4xl">
            Welcome, Administrator
          </h1>

          <p className="mt-3 break-all text-sm text-white/70">
            {user.email}
          </p>

          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75">
            Manage student research projects and academic service requests from
            your KLYRO PW administration workspace.
          </p>
        </section>

       {hasError && (
        <div className="mt-6 rounded-xl bg-red-50 p-4 text-sm text-red-700">
         <p className="font-bold">Dashboard database errors:</p>
         <ul className="mt-2 list-disc pl-5">
           {errors.map((error, index) => (
             <li key={index}>{error}</li>
      ))}
    </ul>
  </div>
        )}

        <section className="mt-8">
          <h2 className="text-2xl font-black text-[#102c24]">
            Dashboard overview
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <article
                key={stat.label}
                className="min-w-0 rounded-2xl border border-[#e7e4dc] bg-white p-6"
              >
                <span className="text-3xl">{stat.icon}</span>
                <p className="mt-4 text-sm font-medium text-slate-500">
                  {stat.label}
                </p>
                <p className="mt-2 text-3xl font-black text-[#102c24]">
                  {stat.value}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="text-2xl font-black text-[#102c24]">
            Recent service requests
          </h2>

          {!requests || requests.length === 0 ? (
            <div className="mt-5 rounded-2xl border border-[#e7e4dc] bg-white p-8 text-center">
              <p className="text-slate-500">
                No service requests have been submitted yet.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              {(requests as ServiceRequest[] | null)?.map((request: ServiceRequest) => (
                <article
                  key={request.id}
                  className="min-w-0 rounded-2xl border border-[#e7e4dc] bg-white p-5"
                >
                  <h3 className="break-words font-bold text-[#102c24]">
                    {request.service_type}
                  </h3>

                  {request.project_title && (
                    <p className="mt-2 break-words text-sm text-slate-500">
                      Project: {request.project_title}
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap justify-between gap-3">
                    {request.created_at
                     ? request.created_at.slice(0, 10)
                     : "Date unavailable"}

                    <span className="rounded-full bg-[#f5f5f0] px-3 py-1 text-xs font-bold text-[#9a7535]">
                      {request.status}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="mt-12 border-t border-[#e7e4dc] py-6 text-center text-sm text-slate-500">
          © 2026 KLYRO PW Administration
        </footer>
      </div>
    </main>
  );
}
