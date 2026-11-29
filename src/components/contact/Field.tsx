import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'

type Props = {
  id: string
  label: string
  error?: string
  multiline?: boolean
} & InputHTMLAttributes<HTMLInputElement> &
  TextareaHTMLAttributes<HTMLTextAreaElement>

export function Field({ id, label, error, multiline, ...props }: Props) {
  const shared = {
    id,
    name: id,
    className: 'field__input',
    'aria-invalid': Boolean(error),
    'aria-describedby': error ? `${id}-error` : undefined,
    required: true,
  }
  return (
    <div className="field">
      <label htmlFor={id} className="text-sm font-semibold text-silver">{label}</label>
      {multiline ? <textarea rows={4} {...props} {...shared} /> : <input {...props} {...shared} />}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-alert">{error}</p>
      )}
    </div>
  )
}
