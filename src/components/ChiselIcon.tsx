type ChiselIconProps = {
  className?: string;
};

export function ChiselIcon({ className }: ChiselIconProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M6 20.5 18.5 8l3.5 3.5L9.5 24 6 20.5Z"
        fill="#c8cdd4"
        stroke="#5a6472"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 8 24 2.5 29.5 8 24 13.5 18.5 8Z"
        fill="#e8ecf0"
        stroke="#5a6472"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M4 24.5c0-1.2 1-2.2 2.2-2.2h4.6l-2.8 2.8H6.2c-.7 0-1.2.5-1.2 1.2v.2H4v-.2Z"
        fill="#8b5a2b"
        stroke="#5c3d1e"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M2.5 26.5h8.5v2.5H2.5v-2.5Z"
        fill="#a66b32"
        stroke="#5c3d1e"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}
