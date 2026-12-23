import { useState } from "react";
import api from "../api/axios";

const inputClass =
  "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500";

const TransactionModal = ({ customerId, type, onClose, onSaved }) => {
  const [form, setForm] = useState({ amount: "", note: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isCredit = type === "credit";

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await api.post("/transactions", {
        customer: customerId,
        type,
        amount: Number(form.amount),
        note: form.note,
      });
      onSaved();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-20">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">
            {isCredit ? "Add credit (items given)" : "Add payment (money received)"}
          </h2>
          <button type="button" onClick={onClose}
            className="text-slate-400 hover:text-slate-700 text-xl leading-none">
            ×
          </button>
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Amount (₹)</label>
          <input type="number" name="amount" value={form.amount} onChange={handleChange}
            placeholder="500" min="1" step="any" className={inputClass} required />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Note (optional)</label>
          <input name="note" value={form.note} onChange={handleChange}
            placeholder={isCredit ? "chai, sugar" : "paid cash"} className={inputClass} />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose}
            className="flex-1 rounded-lg border border-slate-300 py-2.5 font-medium text-slate-700 hover:bg-slate-50">
            Cancel
          </button>
          <button type="submit" disabled={loading}
            className={`flex-1 rounded-lg text-white font-semibold py-2.5 disabled:opacity-60 ${
              isCredit ? "bg-red-600 hover:bg-red-700" : "bg-emerald-600 hover:bg-emerald-700"
            }`}>
            {loading ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default TransactionModal;