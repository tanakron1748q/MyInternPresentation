import type { ReactNode } from "react";

type PageHeadingProps = {
  label: string;
  title: string;
  children: ReactNode;
};

export function PageHeading({ label, title, children }: PageHeadingProps) {
  return (
    <header className="page-heading">
      <p className="page-label">{label}</p>
      <h1>{title}</h1>
      <p className="page-intro">{children}</p>
    </header>
  );
}
