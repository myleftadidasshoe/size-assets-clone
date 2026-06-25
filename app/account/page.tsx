export default function AccountPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-24 md:py-32">
      <h1 className="text-3xl font-semibold tracking-tight">Account</h1>
      <p className="mt-4 text-black/60">Sign in to view your orders and downloads.</p>
      <form className="mt-8 space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-black/30"
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-black/30"
        />
        <button className="h-12 w-full rounded-full bg-black text-sm font-medium text-white transition-colors hover:bg-black/80">
          Sign in
        </button>
      </form>
    </div>
  );
}
