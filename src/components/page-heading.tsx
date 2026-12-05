import type { ReactNode } from "react";

type PageHeadingProps = {
  title: string;
  children: ReactNode;
};

export function PageHeading({ title, children }: PageHeadingProps) {
  return (
    <header>
      <h1 id="page-title" className="wrap-break-word text-(length:--text-title) leading-tight">{title}</h1>
      <p className="mt-[0.8rem] max-w-172 text-(length:--text-lead) text-(--muted)">{children}</p>
    </header>
  );
}
