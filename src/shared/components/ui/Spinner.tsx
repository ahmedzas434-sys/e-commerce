export default function Spinner() {
  return (
    <div role="status" className="flex justify-center gap-2 py-8">
      <span className="sr-only">Loading</span>
      {["0ms", "150ms", "300ms"].map((animationDelay) => (
        <span
          key={animationDelay}
          style={{ animationDelay }}
          className="bg-primary-600 size-3 animate-bounce rounded-full"
        />
      ))}
    </div>
  );
}
