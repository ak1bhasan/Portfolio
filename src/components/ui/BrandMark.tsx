export function BrandMark({ size = 36 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      width={size}
      height={size}
      aria-hidden="true"
    >
      <g fill="var(--forest)">
        <path d="M1 36 16.8 4h7.4L8.4 36Z" />
        <path d="M25.4 9.5 39 36h-7.9L21.5 17.3Z" />
        <path d="M12.1 36l5.5-11.1h7L19.2 36Z" />
      </g>
    </svg>
  )
}
