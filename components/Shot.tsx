// A real screen from the partner dashboard, framed simply.
export function Shot({ src, alt, width = 2560, height = 1600, className = '' }: {
  src: string; alt: string; width?: number; height?: number; className?: string
}) {
  return (
    <figure className={`shot ${className}`}>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    </figure>
  )
}
