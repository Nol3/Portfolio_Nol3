/**
 * Infinite horizontal ticker. The list is duplicated once so the CSS
 * keyframe (translateX -50%) loops seamlessly.
 */
export default function Marquee({
  items,
  className = '',
  speed = 'normal',
}: {
  items: string[];
  className?: string;
  speed?: 'normal' | 'slow';
}) {
  const row = [...items, ...items];
  return (
    <div className={`marquee-mask overflow-hidden ${className}`}>
      <div
        className={`flex w-max gap-3 ${
          speed === 'slow' ? 'animate-marquee-slow' : 'animate-marquee'
        } hover:[animation-play-state:paused]`}
      >
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex-shrink-0 px-3 py-1.5 bg-white/[0.03] border border-white/[0.07] rounded-lg text-xs font-mono text-slate-400 whitespace-nowrap"
            aria-hidden={i >= items.length}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
