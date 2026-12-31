type Props = {
  title: string;
  /** Large grows on wider screens. Small keeps the size of a phone. */
  size?: "large" | "small";
};

/** The last word of the title is emerald: "Featured Products". */
export default function SectionHeading({ title, size = "large" }: Props) {
  const words = title.split(" ");
  const lastWord = words.pop();

  return (
    <h2
      className={`text-navy flex items-center gap-3 text-2xl font-bold ${size === "large" ? "sm:text-3xl" : ""}`}
    >
      <span
        aria-hidden
        className="to-primary-700 h-8 w-1.5 shrink-0 rounded-full bg-linear-to-b from-emerald-500"
      />
      <span>
        {words.join(" ")} <span className="text-emerald-600">{lastWord}</span>
      </span>
    </h2>
  );
}
