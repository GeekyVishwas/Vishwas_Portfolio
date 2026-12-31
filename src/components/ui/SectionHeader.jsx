// components/ui/SectionHeader.jsx — Left-aligned to master 12-column grid
export function SectionHeader({ tag, title, subtitle }) {
  return (
    <div className="col-span-full mb-12 flex flex-col gap-2">
      <span
        className="type-label"
        style={{ color: 'var(--color-accent)' }}
      >
        {tag}
      </span>
      <h2 className="type-h2">{title}</h2>
      {subtitle && <p className="type-body mt-2">{subtitle}</p>}
    </div>
  );
}
