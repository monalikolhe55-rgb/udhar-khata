const AuthLayout = ({ title, subtitle, children }) => (
  <div className="min-h-screen grid lg:grid-cols-2 bg-slate-50">
    <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 text-white p-12">
      <div className="text-2xl font-bold tracking-tight">Udhaar Khata</div>
      <div>
        <h2 className="text-4xl font-bold leading-tight">
          Keep every rupee of credit on record.
        </h2>
        <p className="mt-4 text-indigo-100 max-w-md">
          Track who owes you, record payments, and remind customers on
          WhatsApp in one tap.
        </p>
      </div>
      <p className="text-sm text-indigo-200">Built for local shops</p>
    </div>

    <div className="flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="lg:hidden text-center text-2xl font-bold text-indigo-700 mb-6">
          Udhaar Khata
        </div>
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-100 p-8">
          <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
          <p className="text-slate-500 mt-1 mb-6">{subtitle}</p>
          {children}
        </div>
      </div>
    </div>
  </div>
);

export default AuthLayout;