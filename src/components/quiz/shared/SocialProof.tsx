'use client'

interface Props {
  text: string
}

export function SocialProof({ text }: Props) {
  return <p className="mt-4 text-center text-xs text-[#4A4A4D] leading-relaxed">{text}</p>
}
