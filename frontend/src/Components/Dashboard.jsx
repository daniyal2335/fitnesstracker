import { useEffect, useState } from "react";
import Sidebar from "../Components/Sidebar.jsx";
import Topbar from "../Components/Topbar.jsx";
import StatsCard, { Card } from "../Components/StatsCard.jsx";
import OrdersTable from "../Components/OrdersTable.jsx";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import axios from "axios";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({});
  const [weekly, setWeekly] = useState([]);
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({});
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  // Fetch stats + user info
  useEffect(() => {
    const fetchData = async () => {
      if (!token) return window.location.href = "/login";
      try {
        const res = await axios.get("http://localhost:3000/api/dashboard/stats", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data.user);
        setStats(res.data.stats);
        setWeekly(res.data.weekly);
        setProfile(res.data.user);
      } catch (err) {
        localStorage.removeItem("token");
        window.location.href = "/login";
      }
    };
    fetchData();
  }, []);

  if (!user) return <p className="text-center mt-10">Loading...</p>;

  const handleProfileChange = e => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setProfile(prev => ({ ...prev, profileImage: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const saveProfile = async () => {
    try {
      const res = await axios.put("http://localhost:3000/api/profile/update", profile, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(res.data.user);
      setMessage("✅ Profile updated!");
      setEditing(false);
    } catch (err) {
      setMessage("❌ Could not update profile");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar user={user} />

        <main className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatsCard title="Total Orders" value={stats.totalOrders} />
          <StatsCard title="Total Spent" value={`$${stats.totalSpent?.toFixed(2)}`} />
          <StatsCard title="Completed" value={stats.completed} sub={`Pending ${stats.pending} • Cancelled ${stats.cancelled}`} />
        </main>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2">
            <h2 className="text-lg font-semibold mb-4">Weekly Activity</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={weekly}>
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card>
            <h2 className="text-lg font-semibold mb-4 flex justify-between items-center">
              Profile
              <button
                className="text-blue-500 text-sm"
                onClick={() => setEditing(prev => !prev)}
              >
                {editing ? "Cancel" : "Edit"}
              </button>
            </h2>

            {message && <p className="text-center text-sm mb-2">{message}</p>}

            <div className="space-y-2 text-sm">
              {editing ? (
                <>
                  <div>
                    <label className="block text-gray-500 text-xs">Name</label>
                    <input type="text" name="name" value={profile.name} onChange={handleProfileChange} className="w-full border rounded p-1" />
                  </div>
                  <div>
                    <label className="block text-gray-500 text-xs">Email</label>
                    <input type="email" name="email" value={profile.email} onChange={handleProfileChange} className="w-full border rounded p-1" />
                  </div>
                  <div>
                    <label className="block text-gray-500 text-xs">Username</label>
                    <input type="text" name="username" value={profile.username} onChange={handleProfileChange} className="w-full border rounded p-1" />
                  </div>
                  <div>
                    <label className="block text-gray-500 text-xs">Theme</label>
                    <input type="text" name="theme" value={profile.preferences?.theme || ""} onChange={e => setProfile(prev => ({ ...prev, preferences: { ...prev.preferences, theme: e.target.value } }))} className="w-full border rounded p-1" />
                  </div>
                  <div>
                    <label className="block text-gray-500 text-xs">Profile Image</label>
                    <input type="file" onChange={handleImageChange} className="w-full" />
                    {profile.profileImage && <img src={profile.profileImage} alt="Profile" className="h-20 w-20 mt-2 rounded-full object-cover" />}
                  </div>
                  <button onClick={saveProfile} className="mt-2 bg-blue-500 text-white px-3 py-1 rounded">Save</button>
                </>
              ) : (
                <>
                  <p><span className="text-gray-500">Name:</span> {user.name}</p>
                  <p><span className="text-gray-500">Email:</span> {user.email}</p>
                  <p><span className="text-gray-500">Username:</span> {user.username}</p>
                  <p><span className="text-gray-500">Theme:</span> {user.preferences?.theme}</p>
                  {user.profileImage && <img src={user.profileImage} className="h-20 w-20 mt-2 rounded-full object-cover" />}
                </>
              )}
            </div>
          </Card>
        </div>

        <div className="p-6">
          <OrdersTable />
        </div>
      </div>
    </div>
  );
}
