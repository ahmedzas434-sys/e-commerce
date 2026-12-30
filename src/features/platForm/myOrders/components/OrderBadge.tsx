type Props = {
  /** Green when done, orange while it is still open. */
  isDone: boolean;
  text: string;
};

export default function OrderBadge({ isDone, text }: Props) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-medium ${isDone ? "bg-primary-100 text-primary-700" : "bg-orange-100 text-orange-800"}`}
    >
      {text}
    </span>
  );
}
