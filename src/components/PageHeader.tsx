import type { ReactElement } from "react";
import "./PageHeader.scss";

interface Props {
  title: string;
  // Optional subtitle / breadcrumb text
  subtitle?: string;
  // Optional slot for action buttons (e.g. "Add new")
  actions?: ReactElement;
}

export default function PageHeader({ title, subtitle, actions }: Props): ReactElement {
  return (
    <header className="page-header">
      <div className="page-header__text">
        <h1 className="page-header__title">{title}</h1>
        {subtitle && <p className="page-header__subtitle">{subtitle}</p>}
      </div>
      {actions && <div className="page-header__actions">{actions}</div>}
    </header>
  );
}
