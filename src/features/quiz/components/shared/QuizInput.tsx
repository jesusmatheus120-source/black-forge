'use client'

interface Props {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  error?: string
}

export function QuizInput({ value, onChange, placeholder, error }: Props) {
  return (
    <div className="w-full">
      <input
        type="email"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete="email"
        inputMode="email"
        className={[
          'w-full px-5 py-4 rounded-superficie border bg-superficie text-branco-cinza text-base',
          'placeholder:text-aco outline-none transition-all duration-150',
          'focus:border-dourado focus:shadow-[0_0_0_1px_var(--color-dourado)]',
          error ? 'border-brasa' : 'border-linha',
        ].join(' ')}
      />
      {error && <p className="mt-2 text-sm text-brasa-texto">{error}</p>}
    </div>
  )
}
