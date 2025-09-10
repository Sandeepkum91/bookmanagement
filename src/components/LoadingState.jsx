export default function LoadingState({ message = "Loading..." }) {
  return (
    <div className="bg-white/70 backdrop-blur-sm rounded-xl p-12 text-center shadow-lg border border-white/20">
      <div className="inline-flex items-center space-x-3">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        <span className="text-slate-600 font-medium">{message}</span>
      </div>
    </div>
  )
}
