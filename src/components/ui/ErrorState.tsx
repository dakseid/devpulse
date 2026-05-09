import { AlertCircle, RefreshCw } from 'lucide-react'

interface Props { message: string; onRetry?: () => void }

export default function ErrorState({ message, onRetry }: Props) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-6">
      <AlertCircle className="text-red-400 mb-4" size={48} />
      <h3 className="text-text-primary text-lg font-semibold mb-2">Something went wrong</h3>
      <p className="text-text-secondary text-sm max-w-sm mb-6">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 bg-brand hover:bg-brand-dark text-white text-sm font-medium px-6 py-2.5 rounded-full transition-colors"
        >
          <RefreshCw size={14} /> Try again
        </button>
      )}
    </div>
  )
}
