'use client'

interface Props {
  text: string
}

export function SocialProof({ text }: Props) {
  return <p className="mt-4 text-center text-xs text-aco leading-relaxed">{text}</p>
}
