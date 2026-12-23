import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import Layout from "../components/Layout";
import AddCustomerModal from "../components/AddCustomerModal";
import { formatMoney } from "../utils/format";

const filters = ["All", "Pending", "Cleared"];

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);

  const loadCustomers = async () => {
    try {
      const { data } = await api.get("/customers", { params: { search } });
      setCustomers(data.customers);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not load customers");
    } finally {
      setLoading(false);
    }
  };

  // reload when the search text changes (waits 300ms after typing stops)
  useEffect(() => {
    const timer = setTimeout(loadCustomers, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const visible = customers.filter((c) => {
    if (filter === "Pending") return c.balance > 0;
    if (filter === "Cleared") return c.balance <= 0;
    return true;
  });

  return (
    <Layout>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Customers</h1>
          <p className="text-slate-500 text-sm">{customers.length} in your book</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-4 py-2.5 shadow-sm"
        >
          + Add customer
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
        <div className="p-4 border-b border-slate-100 space-y-3">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or phone"
            className="w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <div className="flex gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                  filter === f
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {loading && <p className="p-6 text-center text-slate-500">Loading...</p>}
        {error && <p className="p-6 text-center text-red-600">{error}</p>}

        {!loading && !error && visible.length === 0 && (
          <p className="p-10 text-center text-slate-500">
            {customers.length === 0
              ? "No customers yet. Add your first one."
              : "No customers match this filter."}
          </p>
        )}

        <ul className="divide-y divide-slate-100">
          {visible.map((c) => (
            <li key={c._id}>
              <Link
                to={`/customers/${c._id}`}
                className="flex items-center justify-between px-4 py-3.5 hover:bg-slate-50 transition"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-indigo-100 text-indigo-700 font-semibold flex items-center justify-center">
                    {c.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">{c.name}</p>
                    <p className="text-sm text-slate-500">{c.phone}</p>
                  </div>
                </div>
                <div className="text-right">
                  {c.balance > 0 ? (
                    <>
                      <p className="font-semibold text-red-600">{formatMoney(c.balance)}</p>
                      <p className="text-xs text-slate-400">pending</p>
                    </>
                  ) : (
                    <p className="font-semibold text-emerald-600">Cleared</p>
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {showModal && (
        <AddCustomerModal
          onClose={() => setShowModal(false)}
          onAdded={loadCustomers}
        />
      )}
    </Layout>
  );
};

export default Customers;