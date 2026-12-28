type Props<T extends string> = {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

export default function SortSelect<T extends string>({
  options,
  value,
  onChange,
}: Props<T>) {
  return (
    <label className="text-muted flex items-center gap-2 text-sm">
      Sort by
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as T)}
        className="border-line text-body focus:border-primary-600 rounded-lg border bg-white px-3 py-2"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
