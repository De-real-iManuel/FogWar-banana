type FeintMarkProps = { inverse?: boolean; compact?: boolean };
export function FeintMark({ inverse = false, compact = false }: FeintMarkProps) {
  const color = inverse ? "#F1EFE7" : "#111310";
  return (
    <svg width={compact ? 30 : 36} height={compact ? 30 : 36} viewBox="0 0 40 40" fill="none" aria-label="Feint mark" role="img">
      <path d="M20 2.5 37.5 12.6v14.8L20 37.5 2.5 27.4V12.6L20 2.5Z" stroke={color} strokeWidth="1.4"/>
      <path d="M20 2.5v17.2l17.5 7.7M20 19.7 2.5 27.4M20 19.7 7.2 12.3" stroke={color} strokeWidth="1.2"/>
      <path d="m20 19.7 7.8-4.5v9L20 28.7l-7.8-4.5v-9L20 19.7Z" fill="#E76543"/>
      <path d="m16.8 20.1 2.2 2.2 4.4-5" stroke="#F1EFE7" strokeWidth="1.5" strokeLinecap="square"/>
    </svg>
  );
}
