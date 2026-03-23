import type { ReactElement } from "react";
import "./ErrorMessage.scss";

interface Props {
  message: string;
  // Optional retry callback — renders a "Try again" button when provided
  onRetry?: () => void;
}

export default function ErrorMessage({ message, onRetry }: Props): ReactElement {
  return (
    <div className="error-message" role="alert">
      <p className="error-message__text">{message}</p>
      {onRetry && (
        <button className="error-message__retry" onClick={onRetry} type="button">
          Try again
        </button>
      )}
    </div>
  );
}
