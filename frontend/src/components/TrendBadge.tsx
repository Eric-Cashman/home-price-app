interface Props {
  value: number;
  label?: string;
}

export default function TrendBadge({ value, label }: Props) {
  const up = value > 0;
  const flat = value === 0;
  const cls = flat ? 'badge-flat' : up ? 'badge-up' : 'badge-down';
  const arrow = flat ? '→' : up ? '↑' : '↓';
  return (
    <span className={`trend-badge ${cls}`} title={label}>
      {arrow} {Math.abs(value).toFixed(2)}%
      {label && <span className="badge-label"> {label}</span>}
    </span>
  );
}
