import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/cn";

type Props = {
  label: string;
  hint?: string;
  error?: string;
  multiline?: boolean;
} & ComponentProps<"input"> &
  Pick<ComponentProps<"textarea">, "rows">;

/**
 * Labelled text input or textarea. The label is always visible (3.3.2),
 * and hint and error text are tied to the field with aria-describedby.
 */
export function TextField({
  label,
  hint,
  error,
  multiline,
  id,
  className,
  rows = 3,
  ...props
}: Props) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const hintId = hint ? `${fieldId}-hint` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;

  const fieldClasses = cn(
    "block w-full rounded-[var(--radius-control)] border bg-white px-3 py-2.5 text-base text-ink-900 placeholder:text-ink-600",
    error ? "border-danger-700" : "border-border-strong",
    className,
  );

  const shared = {
    id: fieldId,
    "aria-describedby": describedBy,
    "aria-invalid": error ? true : undefined,
    className: fieldClasses,
  };

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={fieldId} className="text-sm font-medium text-ink-900">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="text-sm text-ink-600">
          {hint}
        </p>
      )}
      {multiline ? (
        <textarea
          rows={rows}
          {...shared}
          {...(props as ComponentProps<"textarea">)}
        />
      ) : (
        <input {...shared} {...props} />
      )}
      {error && (
        <p id={errorId} className="text-sm font-medium text-danger-700">
          {error}
        </p>
      )}
    </div>
  );
}
