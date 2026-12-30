/** The open box of the design. Tabler has no filled one. */
export default function OpenBoxIcon() {
  return (
    <svg aria-hidden width="72" height="66" viewBox="0 0 72 66">
      <path
        d="M36 11 57 21.5l4.5 8-5.5 1V44L36 55.5 16 44V33.5L10.5 31 15 22z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* The opening and the flap have the gray of the circle behind. */}
      <path d="m36 14.5 14 8-14 7.5-14-7.5z" className="fill-gray-100" />
      <path d="m16.5 28.8 14 8" strokeWidth="4.5" className="stroke-gray-100" />
    </svg>
  );
}
