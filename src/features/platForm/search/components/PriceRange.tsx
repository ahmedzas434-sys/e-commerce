import { useDraft } from "../hooks/useDraft";
import { readPrice } from "../utils/searchFilters";

const quickPrices = [
  { label: "Under 500", max: 500 },
  { label: "Under 1K", max: 1000 },
  { label: "Under 5K", max: 5000 },
  { label: "Under 10K", max: 10000 },
];

type PriceInputProps = {
  label: string;
  placeholder: string;
  value?: number;
  onSave: (value?: number) => void;
};

/** Saves on Enter or when the user leaves the input, not on every key. */
function PriceInput({ label, placeholder, value, onSave }: PriceInputProps) {
  const [draft, setDraft] = useDraft(value ? String(value) : "");
  const save = () => onSave(readPrice(draft));

  return (
    <label className="text-muted min-w-0 text-xs">
      {label}
      <input
        type="text"
        inputMode="numeric"
        maxLength={7}
        placeholder={placeholder}
        value={draft}
        onChange={(event) => setDraft(event.target.value.replace(/\D/g, ""))}
        onBlur={save}
        onKeyDown={(event) => event.key === "Enter" && save()}
        className="border-line text-navy placeholder:text-muted focus:border-primary-600 focus:ring-primary-100 mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm focus:ring-2 focus:outline-none"
      />
    </label>
  );
}

type Prices = { min?: number; max?: number };
type Props = Prices & { onChange: (prices: Prices) => void };

export default function PriceRange({ min, max, onChange }: Props) {
  return (
    <fieldset>
      <legend className="text-navy mb-4 font-bold">Price Range</legend>
      <div className="grid grid-cols-2 gap-3">
        <PriceInput
          label="Min (EGP)"
          placeholder="0"
          value={min}
          onSave={(value) => onChange({ min: value })}
        />
        <PriceInput
          label="Max (EGP)"
          placeholder="No limit"
          value={max}
          onSave={(value) => onChange({ max: value })}
        />
      </div>
      {min && max && min > max ? (
        <p role="alert" className="mt-2 text-xs text-red-600">
          The min price is higher than the max price.
        </p>
      ) : null}

      <div className="mt-3 flex flex-wrap gap-2">
        {quickPrices.map((quick) => {
          const isActive = !min && max === quick.max;

          return (
            <button
              key={quick.max}
              type="button"
              aria-pressed={isActive}
              // A second click takes the limit away.
              onClick={() =>
                onChange({
                  min: undefined,
                  max: isActive ? undefined : quick.max,
                })
              }
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${isActive ? "bg-primary-600 text-white" : "hover:bg-primary-100 bg-gray-100"}`}
            >
              {quick.label}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
