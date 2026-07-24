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
          'w-full px-5 py-4 rounded-2xl border bg-[#0B0B0B] text-[#F5F5F5] text-base',
          'placeholder:text-[#3A3A3A] outline-none transition-all duration-150',
          'focus:border-[#D4A017] focus:shadow-[0_0_0_1px_#D4A017]',
          error ? 'border-[#E53935]' : 'border-[#1E1E1E]',
        ].join(' ')}
      />
      {error && <p className="mt-2 text-sm text-[#E53935]">{error}</p>}
    </div>
  )
}
