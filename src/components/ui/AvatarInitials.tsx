interface Props {
  name: string | null;
  email: string;
  size?: 'sm' | 'md' | 'lg';
}

function getInitials(name: string | null, email: string): string {
  if (name) {
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return parts[0].slice(0, 2).toUpperCase();
  }
  return email.slice(0, 2).toUpperCase();
}

const SIZE_MAP = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-9 w-9 text-sm',
  lg: 'h-11 w-11 text-base',
};

export function AvatarInitials({ name, email, size = 'md' }: Props) {
  const initials = getInitials(name, email);
  return (
    <div
      className={`shrink-0 flex items-center justify-center rounded-full bg-superficie-alta border border-linha-forte font-bold text-branco-cinza ${SIZE_MAP[size]}`}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}
