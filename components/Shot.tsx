// A real screen from the partner dashboard, in a quiet browser frame.
export function Shot({ src, alt, url = 'partners.myzome.app', width = 2560, height = 1600, className = '' }: {
  src: string; alt: string; url?: string; width?: number; height?: number; className?: string
}) {
  return (
    <figure className={`shot ${className}`}>
      <div className="shot-bar" aria-hidden="true"><i /><i /><i /><span>{url}</span></div>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    </figure>
  )
}
