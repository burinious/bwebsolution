import { Bot, CheckCircle2, FileCheck2, ServerCog } from "lucide-react";

const modules = [
  ["Projects", "Delivery pipeline, milestones, owners, and launch readiness."],
  ["Clients", "Account context, requests, communication, and follow-up."],
  ["AI Agents", "Automation status for documents, support, reporting, and lead handling."],
  ["Proposals", "Qualified opportunities, proposal stages, and approval status."],
  ["System Health", "Deployment, performance, support, and maintenance visibility."],
  ["Operations", "Tasks, decisions, workflows, and business process tracking."],
];

export function LiveDashboardPreview() {
  return (
    <section className="bg-slate-950 px-4 py-20 text-white sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-emerald-300">BOS dashboard concept</p>
          <h2 className="text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">What a business operating system can make visible.</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            This is not presented as client proof. It shows the kind of operating layer B Web Solutions can design for agencies, institutions, and growing teams.
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-emerald-950/20 sm:p-6">
          <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
            <div>
              <p className="text-sm text-emerald-300">Example BOS Preview</p>
              <p className="text-xl font-semibold">Business Operating System</p>
            </div>
            <span className="rounded-md bg-emerald-300/10 px-3 py-1 text-xs text-emerald-200">Concept module</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map(([label, detail], index) => (
              <div key={label} className="rounded-md border border-white/10 bg-slate-900/75 p-5">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-emerald-300/10 text-emerald-300">
                  {index === 0 ? <ServerCog className="h-5 w-5" /> : index === 2 ? <Bot className="h-5 w-5" /> : index === 3 ? <FileCheck2 className="h-5 w-5" /> : <CheckCircle2 className="h-5 w-5" />}
                </div>
                <p className="font-semibold">{label}</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
