const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 py-24 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 text-2xl text-red-400">
        !
      </div>
      <p className="text-neutral-300">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="rounded-full bg-amber-500 px-6 py-2 text-sm font-medium text-neutral-950 transition hover:bg-amber-400"
        >
          Try again
        </button>
      )}
    </div>
  )
}

export default ErrorMessage
