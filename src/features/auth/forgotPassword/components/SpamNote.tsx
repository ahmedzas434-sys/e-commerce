import { IconInfoCircleFilled } from "@tabler/icons-react";

type Props = {
  /** The code input points to this id, so screen readers read the note too. */
  id: string;
};

/** Always visible in step 2, because the email often lands in Spam. */
export default function SpamNote({ id }: Props) {
  return (
    <div
      id={id}
      className="border-primary-200 bg-primary-50 flex gap-3 rounded-xl border p-4 text-sm"
    >
      <IconInfoCircleFilled
        size={20}
        aria-hidden
        className="text-primary-600 shrink-0"
      />
      <div className="min-w-0">
        <p className="text-navy font-semibold">Can&apos;t find the email?</p>
        <p className="mt-1">It may be in your Spam or Junk folder.</p>
      </div>
    </div>
  );
}
