const Loader = ({ label = 'Loading movies…' }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-24 text-neutral-400">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-neutral-700 border-t-amber-500" />
      <p className="text-sm tracking-wide">{label}</p>
    </div>
  )
}

export default Loader
