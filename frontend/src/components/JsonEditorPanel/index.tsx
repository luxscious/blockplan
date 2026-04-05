import type { ZodError } from "zod";
import { ValidationFeedback } from "../ValidationFeedback";
import { panelStyle, labelStyle, textareaStyle } from "./jsonEditorPanel.css";

interface JsonEditorPanelProps {
  rawJson: string;
  validationError: ZodError | null;
  parseError: string | null;
  isValid: boolean;
  onJsonChange: (json: string) => void;
}

export function JsonEditorPanel({
  rawJson,
  validationError,
  parseError,
  isValid,
  onJsonChange,
}: JsonEditorPanelProps) {
  return (
    <div className={panelStyle}>
      <span className={labelStyle}>Model JSON</span>
      <textarea
        className={textareaStyle}
        value={rawJson}
        onChange={(e) => onJsonChange(e.target.value)}
        spellCheck={false}
      />
      <ValidationFeedback
        validationError={validationError}
        parseError={parseError}
        isValid={isValid}
      />
    </div>
  );
}
