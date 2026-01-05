interface IErrorProps {
  message: string;
  onRetry: () => void;
}

const Error = ({ message, onRetry }: IErrorProps) => {
  return (
    <div className="flex items-center justify-center h-screen">
      <div className="text-center p-8 bg-red-50 rounded-lg border border-red-200 max-w-md">
        <div className="text-red-600 text-5xl mb-4">⚠️</div>
        <h2 className="text-xl font-bold text-red-800 mb-2">Error</h2>
        <p className="text-red-700 mb-6">{message}</p>
        <button
          onClick={onRetry}
          className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
        >
          Retry
        </button>
      </div>
    </div>
  );
};

export default Error;
