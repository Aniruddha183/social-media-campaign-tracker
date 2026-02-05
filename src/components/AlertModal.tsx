"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, CheckCircle, Info, XCircle, X } from "lucide-react";

interface AlertModalProps {
  isOpen: boolean;
  title?: string;
  message: string;
  buttonText?: string;
  variant?: "success" | "error" | "warning" | "info";
  onClose: () => void;
}

export default function AlertModal({
  isOpen,
  title,
  message,
  buttonText = "OK",
  variant = "info",
  onClose,
}: AlertModalProps) {
  const getVariantConfig = () => {
    switch (variant) {
      case "success":
        return {
          icon: CheckCircle,
          iconBg: "bg-emerald-500/10",
          iconColor: "text-emerald-600 dark:text-emerald-400",
          buttonBg: "bg-emerald-600 hover:bg-emerald-700",
          defaultTitle: "Success",
        };
      case "error":
        return {
          icon: XCircle,
          iconBg: "bg-destructive/10",
          iconColor: "text-destructive",
          buttonBg: "bg-destructive hover:bg-destructive/90",
          defaultTitle: "Error",
        };
      case "warning":
        return {
          icon: AlertCircle,
          iconBg: "bg-amber-500/10",
          iconColor: "text-amber-600 dark:text-amber-400",
          buttonBg: "bg-amber-600 hover:bg-amber-700",
          defaultTitle: "Warning",
        };
      default:
        return {
          icon: Info,
          iconBg: "bg-blue-500/10",
          iconColor: "text-blue-600 dark:text-blue-400",
          buttonBg: "bg-blue-600 hover:bg-blue-700",
          defaultTitle: "Information",
        };
    }
  };

  const config = getVariantConfig();
  const Icon = config.icon;
  const displayTitle = title || config.defaultTitle;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 p-4"
          >
            <div className="relative rounded-xl border border-border bg-card shadow-2xl">
              {/* Close button */}
              <button
                onClick={onClose}
                className="absolute right-4 top-4 rounded-sm p-1 text-muted-foreground opacity-70 hover:opacity-100 hover:bg-accent transition-all"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Content */}
              <div className="p-6">
                <div className="flex flex-col items-center text-center">
                  {/* Icon */}
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1, type: "spring", damping: 15 }}
                    className={`flex h-14 w-14 items-center justify-center rounded-full ${config.iconBg}`}
                  >
                    <Icon className={`h-7 w-7 ${config.iconColor}`} />
                  </motion.div>

                  {/* Title */}
                  <h3 className="mt-4 text-lg font-semibold tracking-tight">
                    {displayTitle}
                  </h3>

                  {/* Message */}
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {message}
                  </p>
                </div>
              </div>

              {/* Action */}
              <div className="border-t border-border bg-muted/30 px-6 py-4 rounded-b-xl">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className={`w-full rounded-lg px-4 py-2.5 text-sm font-medium text-white shadow-sm transition-colors ${config.buttonBg}`}
                >
                  {buttonText}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
