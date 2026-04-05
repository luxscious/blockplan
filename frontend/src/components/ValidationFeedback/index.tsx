import type { ZodError } from "zod";
import {
  validStyle,
  errorContainerStyle,
  errorTitleStyle,
  errorItemStyle,
} from "./validationFeedback.css";

interface ValidationFeedbackProps {
  validationError: ZodError | null;
  parseError: string | null;
  isValid: boolean;
}

export function ValidationFeedback({
  validationError,
  parseError,
  isValid,
}: ValidationFeedbackProps) {
  if (parseError) {
    return (
      <div className={errorContainerStyle}>
        <p className={errorTitleStyle}>Parse error</p>
        <p className={errorItemStyle}>{parseError}</p>
      </div>
    );
  }

  if (validationError) {
    return (
      <div className={errorContainerStyle}>
        <p className={errorTitleStyle}>
          {validationError.errors.length} validation error
          {validationError.errors.length !== 1 ? "s" : ""}
        </p>
        {validationError.errors.slice(0, 5).map((err, i) => (
          <p key={i} className={errorItemStyle}>
            {err.path.join(".") || "(root)"}: {err.message}
          </p>
        ))}
      </div>
    );
  }

  if (isValid) {
    return <p className={validStyle}>Model valid ✓</p>;
  }

  return null;
}
