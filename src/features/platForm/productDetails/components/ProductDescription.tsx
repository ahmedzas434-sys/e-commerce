type Props = { text: string };

/**
 * The API separates rows with line breaks, and a name from its value with a
 * tab: "Material\tPolyester Blend". Each row gets its own line here.
 */
export default function ProductDescription({ text }: Props) {
  const rows = text
    .split("\n")
    .map((row) => row.trim())
    .filter(Boolean);

  return (
    <div className="space-y-1.5 wrap-break-word">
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
