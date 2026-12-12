"use client";

import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

const control =
  "mt-2 block w-full rounded-sm border bg-card px-4 text-17 text-ink transition-colors placeholder:text-ink-2 aria-[invalid=true]:border-2 aria-[invalid=true]:border-ink";

function Label({ htmlFor, label, required }: { htmlFor: string; label: string; required?: boolean }) {
  return (
    <label htmlFor={htmlFor} className="block text-16 font-medium">
      {label}
      {required ? (
        <span aria-hidden="true" className="text-ink-2">
          {" "}*
        </span>
      ) : (
        <span className="font-normal text-ink-2"> (optional)</span>
      )}
    </label>
  );
}

function Message({ id, error, hint }: { id: string; error?: string; hint?: ReactNode }) {
  return (
    <>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1 text-14 text-ink-2">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-14 font-medium text-ink">
          {error}
        </p>
      )}
    </>
  );
}

function describedBy(id: string, error?: string, hint?: ReactNode) {
  return error ? `${id}-error` : hint ? `${id}-hint` : undefined;
}

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
  prefix?: string;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "id">;

export function Field({ id, label, error, hint, prefix, required, className = "", ...rest }: FieldProps) {
  return (
    <div className={className}>
      <Label htmlFor={id} label={label} required={required} />
      <div className={prefix ? "flex items-stretch" : ""}>
        {prefix && (
          <span className="mt-2 flex h-12 items-center rounded-l-sm border border-r-0 border-rule-strong bg-paper-2 px-3 font-num text-14 text-ink">
            {prefix}
          </span>
        )}
        <input
          id={id}
          name={id}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(id, error, hint)}
          className={`${control} h-12 border-rule-strong ${prefix ? "rounded-l-none" : ""}`}
          {...rest}
        />
      </div>
      <Message id={id} error={error} hint={hint} />
    </div>
  );
}

export function TextArea({
  id,
  label,
  error,
  hint,
  required,
  ...rest
}: { id: string; label: string; error?: string; hint?: ReactNode } & Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "id">) {
  return (
    <div>
      <Label htmlFor={id} label={label} required={required} />
      <textarea
        id={id}
        name={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={`${control} min-h-32 border-rule-strong py-3`}
        {...rest}
      />
      <Message id={id} error={error} hint={hint} />
    </div>
  );
}

export function Select({
  id,
  label,
  error,
  hint,
  options,
  placeholder,
  required,
  ...rest
}: {
  id: string;
  label: string;
  error?: string;
  hint?: ReactNode;
  options: string[];
  placeholder?: string;
} & Omit<SelectHTMLAttributes<HTMLSelectElement>, "id">) {
  return (
    <div>
      <Label htmlFor={id} label={label} required={required} />
      <select
        id={id}
        name={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, error, hint)}
        className={`${control} select h-12 border-rule-strong pr-12`}
        {...rest}
      >
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <Message id={id} error={error} hint={hint} />
    </div>
  );
}

export function CheckboxGroup({
  legend,
  name,
  options,
  values,
  onChange,
}: {
  legend: string;
  name: string;
  options: string[];
  values: string[];
  onChange: (values: string[]) => void;
}) {
  return (
    <fieldset>
      <legend className="text-16 font-medium">
        {legend}
        <span className="font-normal text-ink-2"> (optional)</span>
      </legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((o) => {
          const checked = values.includes(o);
          return (
            <label
              key={o}
              className={`flex min-h-12 cursor-pointer items-center gap-2 rounded-sm border px-3 text-16 transition-colors ${checked ? "border-ink bg-card" : "border-rule-strong bg-card hover:bg-paper-2"}`}
            >
              <input
                type="checkbox"
                name={name}
                value={o}
                checked={checked}
                onChange={(e) => onChange(e.target.checked ? [...values, o] : values.filter((v) => v !== o))}
                className="check"
              />
              {o}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Hidden from people; bots fill it in. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label htmlFor="company_website">Leave this empty</label>
      <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  );
}
