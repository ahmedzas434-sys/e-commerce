// Tabler has no icon close enough to these two of the design. They work like
// Tabler icons: they have a size and take the color of the text.
type Props = { size?: number };

export function CartIcon({ size = 24 }: Props) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M1.5 2.5h1.6a1.4 1.4 0 0 1 1.4 1.1l2.2 11.2a1.6 1.6 0 0 0 1.6 1.3h10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M4.6 3.4h17.2a1.2 1.2 0 0 1 1.2 1.4l-1.4 7a2 2 0 0 1-2 1.6H6.5z"
        fill="currentColor"
      />
      <circle cx="8.6" cy="20.2" r="1.9" fill="currentColor" />
      <circle cx="17.4" cy="20.2" r="1.9" fill="currentColor" />
    </svg>
  );
}

export function SignOutIcon({ size = 24 }: Props) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M8.5 4H5.5a2.5 2.5 0 0 0-2.5 2.5v11a2.5 2.5 0 0 0 2.5 2.5h3"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M14.5 5.5 21.5 12l-7 6.5V15H9V9h5.5z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}
