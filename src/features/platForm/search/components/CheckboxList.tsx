import Skeleton from "@/shared/components/ui/Skeleton";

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
        <div className="space-y-3">
          <Skeleton className="h-4" />
          <Skeleton className="h-4 w-2/3" />
          <Skeleton className="h-4 w-3/4" />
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
        // The small padding leaves room for the focus ring.
        <ul className="max-h-52 space-y-2 overflow-y-auto p-1">
          {items.map(({ _id, name }) => (
            <li key={_id}>
              <label className="hover:text-primary-600 flex cursor-pointer items-center gap-3 text-sm">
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
