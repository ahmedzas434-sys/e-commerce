import { useState } from "react";

/**
 * The text of an input that is sent only on Enter or blur. When the saved
 * value changes (a removed chip, the back button), the text follows it.
 */
export function useDraft(savedValue: string) {
  const [draft, setDraft] = useState(savedValue);
  const [lastSaved, setLastSaved] = useState(savedValue);

  if (savedValue !== lastSaved) {
    setLastSaved(savedValue);
    setDraft(savedValue);
  }

  return [draft, setDraft] as const;
}
