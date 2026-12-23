import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/axios";
import Layout from "../components/Layout";
import TransactionModal from "../components/TransactionModal";
import { formatMoney } from "../utils/format";

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const CustomerDetail = () => {
  const { id } = useParams();
  const [customer, setCustomer] = useState(null);
  const [balance, setBalance] = useState(0);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalType, setModalType] = useState(null); // "credit" | "payment" | null

  const loadData = async () => {
    try {
      const { data } = await api.get(`/transactions/customer/${id}`);
      setCustomer(data.customer);
      setBalance(data.balance);
      setTransactions(data.transactions);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Could not load customer");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const handleDelete = async (transactionId) => {
    if (!window.confirm("Delete this entry? The balance will change.")) return;
    try {
      await api.delete(`/transactions/${transactionId}`);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || "Could not delete");
    }
  };

  const sendReminder = () => {
    const shopName = localStorage.getItem("shopName") || "our shop";
    const message =
      `Hi ${customer.name}, this is a gentle reminder from ${shopName}. ` +
      `Your pending balance is ${formatMoney(balance)}. ` +
      `Please pay when you can. Thank you!`;
    const url = `https://wa.me/91${customer.phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  if (loading) {
    return <Layout><p className="text-center text-slate-500 py-10">Loading...</p></Layout>;
  }

  if (error) {
    return (
      <Layout>
        <div className="text-center py-10">
          <p className="text-red-600 mb-3">{error}</p>
          <Link to="/customers" className="text-indigo-600 font-medium">
            ← Back to customers
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <Link to="/customers" className="text-sm text-indigo-600 font-medium">
        ← Back to customers
      </Link>

      {/* Header card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 mt-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 rounded-full bg-indigo-100 text-indigo-700 text-xl font-semibold flex items-center justify-center">
              {customer.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">{customer.name}</h1>
              <p className="text-slate-500 text-sm">{customer.phone}</p>
              {customer.address && (
                <p className="text-slate-400 text-sm">{customer.address}</p>
              )}
            </div>
          </div>

          <div className="text-right">
            <p className="text-sm text-slate-500">
              {balance < 0 ? "Advance paid" : "Balance"}
            </p>
            <p
              className={`text-3xl font-bold ${
                balance > 0 ? "text-red-600" : "text-emerald-600"
              }`}
            >
              {balance === 0 ? "Cleared" : formatMoney(Math.abs(balance))}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
          <button
            onClick={() => setModalType("credit")}
            className="rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold py-2.5"
          >
            + Add credit
          </button>
          <button
            onClick={() => setModalType("payment")}
            className="rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5"
          >
            + Add payment
          </button>
          <button
            onClick={sendReminder}
            disabled={balance <= 0}
            className="rounded-lg border border-emerald-600 text-emerald-700 font-semibold py-2.5 hover:bg-emerald-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Remind on WhatsApp
          </button>
        </div>
      </div>

      {/* History */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm mt-5">
        <h2 className="px-5 py-4 font-semibold text-slate-900 border-b border-slate-100">
          History
        </h2>

        {transactions.length === 0 ? (
          <p className="p-8 text-center text-slate-500">
            No entries yet. Add a credit or payment above.
          </p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {transactions.map((t) => (
              <li key={t._id} className="flex items-center justify-between px-5 py-3.5">
                <div>
                  <p className="font-medium text-slate-900">
                    {t.type === "credit" ? "Credit given" : "Payment received"}
                    {t.note && (
                      <span className="text-slate-500 font-normal"> · {t.note}</span>
                    )}
                  </p>
                  <p className="text-sm text-slate-400">{formatDate(t.date)}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p
                    className={`font-semibold ${
                      t.type === "credit" ? "text-red-600" : "text-emerald-600"
                    }`}
                  >
                    {t.type === "credit" ? "+" : "−"}
                    {formatMoney(t.amount)}
                  </p>
                  <button
                    onClick={() => handleDelete(t._id)}
                    className="text-sm text-slate-400 hover:text-red-600"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      {modalType && (
        <TransactionModal
          customerId={id}
          type={modalType}
          onClose={() => setModalType(null)}
          onSaved={loadData}
        />
      )}
    </Layout>
  );
};

export default CustomerDetail;