"use client";

function SimpleIcon({ icon, className, style }: { icon: any; className?: string; style?: React.CSSProperties }) {
  const { title, hex, path } = icon || {};
  return (
    <svg
      viewBox="0 0 24 24"
      fill={hex ? `#${hex}` : "currentColor"}
      className={className}
      style={style}
      aria-label={title}
      role="img"
    >
      <path d={path} fill="currentColor" />
    </svg>
  );
}

export default SimpleIcon;
