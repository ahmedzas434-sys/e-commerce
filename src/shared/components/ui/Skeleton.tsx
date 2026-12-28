type Props = { className?: string };

/** A gray block that pulses. Give it a size: <Skeleton className="h-60" /> */
export default function Skeleton({ className = "" }: Props) {
  return (
    <div
      aria-hidden
      className={`animate-pulse rounded-lg bg-gray-200 ${className}`}
    />
  );
}
