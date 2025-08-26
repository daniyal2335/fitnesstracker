import { Home, BarChart2, Settings } from "lucide-react";

const Item = ({ icon: Icon, label }) => (
  <div className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 cursor-pointer">
    <Icon size={18} />
    <span>{label}</span>
  </div>
);

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white h-screen sticky top-0 border-r">
      <div className="px-6 py-5 border-b">
        <h2 className="text-xl font-bold">My Dashboard</h2>
      </div>
      <nav className="p-3 space-y-1">
        <Item icon={Home} label="Overview" />
        <Item icon={BarChart2} label="Analytics" />
        <Item icon={Settings} label="Settings" />
      </nav>
    </aside>
  );
}
