"use client";

import { useToast } from "@/src/contexts/toast-context";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";
import { Button } from "@/src/components/ui/button";

export function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`flex items-center gap-3 p-4 rounded-lg shadow-lg backdrop-blur-sm border animate-in slide-in-from-right-full duration-300 ${
            toast.type === "success"
              ? "bg-green-50/90 border-green-200 text-green-800"
              : toast.type === "error"
              ? "bg-red-50/90 border-red-200 text-red-800"
              : "bg-blue-50/90 border-blue-200 text-blue-800"
          }`}
        >
          {toast.type === "success" && (
            <CheckCircle className="h-5 w-5 text-green-600" />
          )}
          {toast.type === "error" && (
            <AlertCircle className="h-5 w-5 text-red-600" />
          )}
          {toast.type === "info" && <Info className="h-5 w-5 text-blue-600" />}

          <span className="flex-1 text-sm font-medium">{toast.message}</span>

          <Button
            size="sm"
            variant="ghost"
            className="h-6 w-6 p-0 hover:bg-white/50"
            onClick={() => removeToast(toast.id)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      ))}
    </div>
  );
}
