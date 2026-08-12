import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, XCircle, X } from "lucide-react";

export default function Toast({ toast, onClose }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          className={`toast ${toast.type === "error" ? "error" : ""}`}
        >
          {toast.type === "error" ? <XCircle size={19} /> : <CheckCircle2 size={19} />}
          <span>{toast.message}</span>
          <button onClick={onClose} aria-label="Close notification"><X size={15} /></button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
