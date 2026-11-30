import type { ReactNode } from "react";

type PageHeadingProps = {
  label: string;
  title: ReactNode;
  children: ReactNode;
  action?: ReactNode;
};

export function PageHeading({ label, title, children, action }: PageHeadingProps) {
  return (
    <header className="page-heading">
      <p className="page-label">{label}</p>
      <h1 id="page-title">{title}</h1>
      <p className="page-intro">{children}</p>
      {action}
    </header>
  );
}
