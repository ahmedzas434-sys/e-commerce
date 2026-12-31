import Skeleton, { SkeletonText } from "@/shared/components/ui/Skeleton";

// The small padding leaves room for the focus ring.
const list = "max-h-52 space-y-2 p-1";
const row = "flex items-center gap-3 text-sm";
// More than fit in the list, so it is as high as a long real one.
const SKELETON_COUNT = 8;

type Props = {
  title: string;
  /** Undefined while the list is loading. */
  items?: { _id: string; name: string }[];
  /** The message to show when the list could not load. */
  error?: string;
  onRetry: () => void;
  checkedIds: string[];
  onToggle: (id: string) => void;
};

export default function CheckboxList({
  title,
  items,
  error,
  onRetry,
  checkedIds,
  onToggle,
}: Props) {
  return (
    <fieldset>
      <legend className="text-navy mb-4 font-bold">{title}</legend>

      {!items && !error && (
        <div className={`overflow-hidden ${list}`}>
          {Array.from({ length: SKELETON_COUNT }, (_, index) => (
            <div key={index} className={row}>
              <Skeleton className="size-4 shrink-0 rounded" />
              <SkeletonText className="w-28" />
            </div>
          ))}
        </div>
      )}

      {!items && error && (
        <p role="alert" className="text-sm">
          {error}{" "}
          <button
            type="button"
            onClick={onRetry}
            className="text-primary-600 font-medium underline"
          >
            Try again
          </button>
        </p>
      )}

      {items && (
        <ul className={`overflow-y-auto ${list}`}>
          {items.map(({ _id, name }) => (
            <li key={_id}>
              <label className={`hover:text-primary-600 cursor-pointer ${row}`}>
                <input
                  type="checkbox"
                  checked={checkedIds.includes(_id)}
                  onChange={() => onToggle(_id)}
                  className="accent-primary-600 size-4 shrink-0"
                />
                {name}
              </label>
            </li>
          ))}
        </ul>
      )}
    </fieldset>
  );
}
