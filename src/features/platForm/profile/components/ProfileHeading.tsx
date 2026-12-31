type Props = { title: string; subtitle: string };

/** The title above the content of a profile page. */
export default function ProfileHeading({ title, subtitle }: Props) {
  return (
    <div>
      <h2 className="text-navy text-xl font-bold">{title}</h2>
      <p className="text-muted mt-1 text-sm">{subtitle}</p>
    </div>
  );
}
