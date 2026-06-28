export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center bg-premium px-4">
      <div className="grid gap-5 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-lg bg-slate-950 text-emerald-300 shadow-xl shadow-emerald-950/15">
          <div className="h-5 w-5 animate-pulse rounded-sm bg-emerald-300" />
        </div>
        <div className="grid gap-2">
          <p className="text-sm font-semibold text-foreground">Loading B Web Solutions</p>
          <div className="h-1.5 w-48 overflow-hidden rounded-full bg-emerald-100">
            <div className="h-full w-1/2 animate-pulse rounded-full bg-primary" />
          </div>
        </div>
      </div>
    </div>
  );
}
