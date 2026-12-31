import { SkeletonText } from "@/shared/components/ui/Skeleton";

const lines = "space-y-1.5 wrap-break-word";

type Props = {
  /** Undefined while loading. */
  text?: string;
};

/**
 * The API separates rows with line breaks, and a name from its value with a
 * tab: "Material\tPolyester Blend". Each row gets its own line here.
 */
export default function ProductDescription({ text }: Props) {
  if (text === undefined) {
    return (
      <div className={lines}>
        <SkeletonText className="w-56" />
        <SkeletonText className="w-72" />
        <SkeletonText className="w-48" />
      </div>
    );
  }

  const rows = text
    .split("\n")
    .map((row) => row.trim())
    .filter(Boolean);

  return (
    <div className={lines}>
      {rows.map((row, index) => {
        const [name, ...values] = row.split(/\t+/);

        return (
          <p key={index}>
            {values.length > 0 ? (
              <>
                <span className="text-navy font-medium">{name}:</span>{" "}
                {values.join(", ")}
              </>
            ) : (
              row
            )}
          </p>
        );
      })}
    </div>
  );
}
