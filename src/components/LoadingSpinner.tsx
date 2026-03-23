import type { ReactElement } from "react";
import "./LoadingSpinner.scss";

interface Props {
  // Optional label for screen readers — defaults to "Loading…"
  label?: string;
}

export default function LoadingSpinner({ label = "Loading…" }: Props): ReactElement {
  return (
    <div className="loading-spinner" role="status" aria-label={label}>
      <div className="loading-spinner__ring" aria-hidden="true" />
      <span className="loading-spinner__label">{label}</span>
    </div>
  );
}
