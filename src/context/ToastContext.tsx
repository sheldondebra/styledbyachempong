"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastType = "success" | "error" | "info";

type ToastItem = {
  id: number;
  message: string;
  type: ToastType;
};

type ToastInput = {
  message: string;
  type?: ToastType;
  duration?: number;
};

type ToastContextValue = {
  toast: (input: ToastInput | string) => void;
  success: (message: string) => void;
  error: (message: string) => void;
  info: (message: string) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

const DEFAULT_DURATION = 3500;

function toastIcon(type: ToastType) {
  switch (type) {
    case "success":
      return CheckCircle2;
    case "error":
      return AlertCircle;
    default:
      return Info;
  }
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const push = useCallback(
    (input: ToastInput | string) => {
      const payload: ToastInput =
        typeof input === "string" ? { message: input, type: "info" } : input;

      const id = Date.now() + Math.random();
      const type = payload.type ?? "info";
      const duration = payload.duration ?? DEFAULT_DURATION;

      setToasts((current) => [...current, { id, message: payload.message, type }]);

      window.setTimeout(() => dismiss(id), duration);
    },
    [dismiss]
  );

  const value = useMemo(
    () => ({
      toast: push,
      success: (message: string) => push({ message, type: "success" }),
      error: (message: string) => push({ message, type: "error" }),
      info: (message: string) => push({ message, type: "info" }),
    }),
    [push]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-relevant="additions"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[110] flex flex-col items-center gap-2 px-4 sm:items-end sm:px-6"
      >
        {toasts.map((toast) => {
          const Icon = toastIcon(toast.type);
          return (
            <div
              key={toast.id}
              role="status"
              className={cn(
                "animate-toast-in pointer-events-auto flex w-full max-w-sm items-start gap-3 border bg-background px-4 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.12)] sm:w-auto sm:min-w-[280px]",
                toast.type === "success" && "border-emerald-200",
                toast.type === "error" && "border-red-200",
                toast.type === "info" && "border-border"
              )}
            >
              <Icon
                className={cn(
                  "mt-0.5 h-4 w-4 shrink-0",
                  toast.type === "success" && "text-emerald-600",
                  toast.type === "error" && "text-red-600",
                  toast.type === "info" && "text-foreground"
                )}
                strokeWidth={1.75}
              />
              <p className="flex-1 text-[13px] leading-snug text-foreground">
                {toast.message}
              </p>
              <button
                type="button"
                onClick={() => dismiss(toast.id)}
                className="shrink-0 rounded p-0.5 text-muted transition-colors hover:text-foreground"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}
