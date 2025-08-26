export function Card({ children, className = "" }) {
  return <div className={`bg-white rounded-2xl shadow p-6 ${className}`}>{children}</div>;
}

export default function StatsCard({ title, value, sub }) {
  return (
    <Card>
      <p className="text-gray-500">{title}</p>
      <p className="text-2xl font-bold mt-1">{value}</p>
      {sub && <p className="text-sm text-gray-500 mt-1">{sub}</p>}
    </Card>
  );
}
