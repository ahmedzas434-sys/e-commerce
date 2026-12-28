import { SORT_OPTIONS, type SortValue } from "../utils/sortProducts";

type Props = { value: SortValue; onChange: (value: SortValue) => void };

export default function SortSelect({ value, onChange }: Props) {
  return (
    <label className="text-muted flex items-center gap-2 text-sm">
      Sort by
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as SortValue)}
        className="border-line text-body focus:border-primary-600 rounded-lg border bg-white px-3 py-2"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
