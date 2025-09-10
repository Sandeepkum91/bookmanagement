export default function StatCard({ icon, label, value, color }) {
    return (
      <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-white/20">
        <div className="flex items-center">
          <div className={`p-3 rounded-lg ${color.bg}`}>
            {icon}
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-slate-600">{label}</p>
            <p className="text-2xl font-bold text-slate-900">{value}</p>
          </div>
        </div>
      </div>
    )
  }
  