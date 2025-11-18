import { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle, XCircle, AlertCircle, X } from "lucide-react";

const ToastContext = createContext();

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback(
    ({ type = "info", message, duration = 4000 }) => {
      const id = Math.random().toString(36).slice(2, 9);

      setToasts((prev) => [...prev, { id, type, message }]);

      if (duration) {
        setTimeout(() => {
          removeToast(id);
        }, duration);
      }

      return id;
    },
    [],
  );

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const success = useCallback(
    (message, duration) => {
      return addToast({ type: "success", message, duration });
    },
    [addToast],
  );

  const error = useCallback(
    (message, duration) => {
      return addToast({ type: "error", message, duration });
    },
    [addToast],
  );

  const info = useCallback(
    (message, duration) => {
      return addToast({ type: "info", message, duration });
    },
    [addToast],
  );

  return (
    <ToastContext.Provider value={{ success, error, info, removeToast }}>
      {children}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </ToastContext.Provider>
  );
}

function ToastContainer({ toasts, onRemove }) {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 space-y-2 max-w-sm">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          toast={toast}
          onRemove={() => onRemove(toast.id)}
        />
      ))}
    </div>
  );
}

function Toast({ toast, onRemove }) {
  const config = {
    success: {
      icon: CheckCircle,
      bgColor: "bg-white",
      borderColor: "border-green-200",
      iconColor: "text-green-600",
      textColor: "text-gray-900",
    },
    error: {
      icon: XCircle,
      bgColor: "bg-white",
      borderColor: "border-red-200",
      iconColor: "text-red-600",
      textColor: "text-gray-900",
    },
    info: {
      icon: AlertCircle,
      bgColor: "bg-white",
      borderColor: "border-blue-200",
      iconColor: "text-blue-600",
      textColor: "text-gray-900",
    },
  };

  const {
    icon: Icon,
    bgColor,
    borderColor,
    iconColor,
    textColor,
  } = config[toast.type];

  return (
    <div
      className={`${bgColor} ${borderColor} ${textColor} border rounded-lg shadow-lg p-4 flex items-start gap-3 animate-slide-in-right`}
    >
      <Icon className={`${iconColor} w-5 h-5 flex-shrink-0 mt-0.5`} />
      <p className="text-sm font-medium flex-1">{toast.message}</p>
      <button
        onClick={onRemove}
        className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
