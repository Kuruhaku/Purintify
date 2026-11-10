import type { ReactNode } from "react";

interface SummaryCardProps {
  title: string;
  description: string;
  children: ReactNode;
}

export default function SummaryCard({ title, description, children }: SummaryCardProps) {
  return (
    <section className="card-container bg-surface-card border-hairline min-w-0 rounded-lg border p-5 md:p-4">
      <header>
        <h2 className="text-title-sm text-ink font-medium">{title}</h2>
        <p className="text-body-sm text-muted">{description}</p>
      </header>

      <div className="mt-5 md:mt-4">{children}</div>
    </section>
  );
}
