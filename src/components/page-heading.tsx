import type { ReactNode } from "react";

type PageHeadingProps = {
  title: string;
  children: ReactNode;
  action?: ReactNode;
};

export function PageHeading({ title, children, action }: PageHeadingProps) {
  return (
    <header className="page-heading">
      <div>
        <h1 id="page-title">{title}</h1>
        <p className="page-intro">{children}</p>
      </div>
      {action}
    </header>
  );
}
