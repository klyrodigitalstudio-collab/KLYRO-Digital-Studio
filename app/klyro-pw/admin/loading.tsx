
export default function AdminLoading() {
  return (
    <main className="min-h-screen bg-[#F5F5F0] flex items-center justify-center p-6">
      <div className="text-center">
        <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#D6AD60] border-t-transparent" />

        <h2 className="text-xl font-semibold text-[#102C24]">
          Loading KLYRO PW Admin
        </h2>

        <p className="mt-2 text-sm text-gray-600">
          Please wait while we load your dashboard.
        </p>
      </div>
    </main>
  );
}
