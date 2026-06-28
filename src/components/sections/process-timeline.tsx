const steps = ["Discover", "Research", "Strategy", "Design", "Engineer", "Launch", "Scale"];

export function ProcessTimeline() {
  return (
    <div className="grid gap-4 md:grid-cols-7">
      {steps.map((step, index) => (
        <div key={step} className="group relative rounded-lg border border-border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-950/8">
          <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 font-mono text-sm font-semibold text-primary transition-transform group-hover:scale-105">
            {String(index + 1).padStart(2, "0")}
          </div>
          <h3 className="font-semibold text-foreground">{step}</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {index === 0 ? "Clarify goals and constraints." : index === 6 ? "Improve with data and support." : "Move the work from insight to execution."}
          </p>
        </div>
      ))}
    </div>
  );
}
