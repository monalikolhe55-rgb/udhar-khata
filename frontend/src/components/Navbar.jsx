import { NavLink, useNavigate } from "react-router-dom";

const linkClass = ({ isActive }) =>
  `px-3 py-1.5 rounded-lg text-sm font-medium transition ${
    isActive
      ? "bg-indigo-50 text-indigo-700"
      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
  }`;

const Navbar = () => {
  const navigate = useNavigate();
  const shopName = localStorage.getItem("shopName") || "My Shop";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("shopName");
    navigate("/login");
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <span className="text-lg font-bold text-indigo-700">Udhaar Khata</span>
          <nav className="flex gap-1">
            <NavLink to="/dashboard" className={linkClass}>Dashboard</NavLink>
            <NavLink to="/customers" className={linkClass}>Customers</NavLink>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden sm:block text-sm text-slate-500">{shopName}</span>
          <button
            onClick={handleLogout}
            className="text-sm font-medium text-slate-600 hover:text-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;