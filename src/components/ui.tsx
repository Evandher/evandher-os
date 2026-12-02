import Link from "next/link";
import type { ReactNode } from "react";

export function ButtonLink({
  href,
  children,
  secondary = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`button ${secondary ? "button-secondary" : "button-primary"} ${className}`}
    >
      {children}
    </Link>
  );
}
export function Badge({ children }: { children: ReactNode }) {
  return <span className="badge">{children}</span>;
}
export function SectionHeading({
  index,
  eyebrow,
  title,
  children,
  href,
  linkLabel,
}: {
  index?: string;
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        {(index || eyebrow) && (
          <p className="eyebrow">
            {index && <span>{index} / </span>}
            {eyebrow}
          </p>
        )}
        <h2>{title}</h2>
        {children && <p className="section-description">{children}</p>}
      </div>
      {href && (
        <Link className="text-link" href={href}>
          {linkLabel ?? "Explore"}
        </Link>
      )}
    </div>
  );
}
export function PageHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <header className="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="lead">{children}</p>
    </header>
  );
}
export function Breadcrumbs({
  section,
  label,
}: {
  section: "projects" | "lab";
  label: string;
}) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      <Link href={`/${section}`}>
        {section === "projects" ? "Work" : "Lab"}
      </Link>
      <span aria-hidden="true">/</span>
      <span aria-current="page">{label}</span>
    </nav>
  );
}
export function EmptyState({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="empty-state">
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}
