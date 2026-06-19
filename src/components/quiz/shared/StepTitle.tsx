interface Props {
  title: string
  subtitle?: string
  size?: 'normal' | 'large'
}

export function StepTitle({ title, subtitle, size = 'normal' }: Props) {
  return (
    <div className="mb-6">
      <h1
        className={`font-bold text-[#F5F5F5] leading-tight ${size === 'large' ? 'text-[1.75rem]' : 'text-2xl'}`}
      >
        {title}
      </h1>
      {subtitle && (
        <p className="mt-2 text-[#B8B8B8] text-base leading-relaxed">{subtitle}</p>
      )}
    </div>
  )
}
