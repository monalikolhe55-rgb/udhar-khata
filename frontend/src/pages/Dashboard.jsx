import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import Layout from "../components/Layout";
import { formatMoney } from "../utils/format";

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

const StatCard = ({ label, value, color, hint }) => (
  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
    <p className="text-sm text-slate-500">{label}</p>
    <p className={`text-3xl font-bold mt-1 ${color}`}>{value}</p>
    {hint && <p className="text-xs text-slate-400 mt-1">{hint}</p>}
  </div>
);

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/dashboard");
        setData(res.data);
      } catch (err) {
        setError(err.response?.data?.message || "Could not load dashboard");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const shopName = localStorage.getItem("shopName") || "your shop";

  if (loading) {
    return <Layout><p className="text-center text-slate-500 py-10">Loading...</p></Layout>;
  }

  if (error) {
    return <Layout><p className="text-center text-red-600 py-10">{error}</p></Layout>;
  }

  return (
    <Layout>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 text-sm">Here is how {shopName} is doing</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Total pending"
          value={formatMoney(data.totalPending)}
          color="text-red-600"
          hint={`${data.pendingCustomers} of ${data.totalCustomers} customers owe money`}
        />
        <StatCard
          label="Credit given this month"
          value={formatMoney(data.creditThisMonth)}
          color="text-slate-900"
        />
        <StatCard
          label="Received this month"
          value={formatMoney(data.paymentThisMonth)}
          color="text-emerald-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
        {/* Top pending */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="px-5 py-4 font-semibold text-slate-900 border-b border-slate-100">
            Top pending customers
          </h2>
          {data.topPending.length === 0 ? (
            <p className="p-8 text-center text-slate-500">Nobody owes you anything right now.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {data.topPending.map((c) => (
                <li key={c._id}>
                  <Link
                    to={`/customers/${c._id}`}
                    className="flex items-center justify-between px-5 py-3 hover:bg-slate-50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-full bg-indigo-100 text-indigo-700 font-semibold flex items-center justify-center">
                        {c.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">{c.name}</p>
                        <p className="text-sm text-slate-500">{c.phone}</p>
                      </div>
                    </div>
                    <p className="font-semibold text-red-600">{formatMoney(c.balance)}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Recent activity */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="px-5 py-4 font-semibold text-slate-900 border-b border-slate-100">
            Recent activity
          </h2>
          {data.recentTransactions.length === 0 ? (
            <p className="p-8 text-center text-slate-500">No entries yet.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {data.recentTransactions.map((t) => (
                <li key={t._id} className="flex items-center justify-between px-5 py-3">
                  <div>
                    <p className="font-medium text-slate-900">
                      {t.customer?.name || "Deleted customer"}
                    </p>
                    <p className="text-sm text-slate-500">
                      {t.type === "credit" ? "Credit given" : "Payment received"} ·{" "}
                      {formatDate(t.date)}
                    </p>
                  </div>
                  <p
                    className={`font-semibold ${
                      t.type === "credit" ? "text-red-600" : "text-emerald-600"
                    }`}
                  >
                    {t.type === "credit" ? "+" : "−"}
                    {formatMoney(t.amount)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-6 text-center">
        <Link to="/customers" className="text-indigo-600 font-medium hover:underline">
          View all customers →
        </Link>
      </div>
    </Layout>
  );
};

export default Dashboard;