type Props = { className?: string };

/** A gray block that pulses. Give it a size: <Skeleton className="h-60" /> */
export default function Skeleton({ className = "" }: Props) {
  // Two "rounded" classes on one element would fight with each other.
  const corners = className.includes("rounded") ? "" : "rounded-lg";

  return (
    // A <span>, because a <div> is not allowed inside a <p>, <h2> or <button>.
    <span
      aria-hidden
      className={`block bg-gray-200 motion-safe:animate-pulse ${corners} ${className}`}
    />
  );
}

/**
 * One gray line of text. "h-lh" is the height of one line, so with the text
 * size of the real text it is exactly as tall: <SkeletonText className="w-20 text-xs" />
 */
export function SkeletonText({ className = "" }: Props) {
  return (
    <span className={`flex h-lh max-w-full items-center ${className}`}>
      <Skeleton className="h-[0.8em] w-full rounded" />
    </span>
  );
}
