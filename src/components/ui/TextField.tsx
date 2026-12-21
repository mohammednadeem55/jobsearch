import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { Icon } from "./Icon";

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
    "block min-h-10 w-full rounded-[var(--radius-control)] border bg-white px-3 py-2 text-body text-ink-900 shadow-[var(--shadow-xs)] transition-[border-color,box-shadow] duration-150 placeholder:text-ink-600 hover:border-ink-600 focus-visible:border-brand-700 focus-visible:outline-offset-1",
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
      <label htmlFor={fieldId} className="text-small font-semibold text-ink-900">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="text-small text-ink-600">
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
        <p id={errorId} className="flex items-center gap-1.5 text-small font-medium text-danger-700">
          <Icon name="alert" className="size-4" />
          {error}
        </p>
      )}
    </div>
  );
}
