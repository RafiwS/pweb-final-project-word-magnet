import React from "react";
import { Button } from "@/components/ui/button";

interface NotificationDialogProps {
  isOpen: boolean;
  type: "success" | "error";
  title: string;
  message: string;
  onClose: () => void;
}

const NotificationDialog: React.FC<NotificationDialogProps> = ({ isOpen, type, title, message, onClose }) => {
  if (!isOpen) return null;

  const isSuccess = type === "success";

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 animate-in fade-in duration-200">
      <div className={`
        bg-white p-8 rounded-3xl text-center max-w-sm w-[90%] border-4 shadow-2xl transform transition-all scale-100
        ${isSuccess ? "border-green-400" : "border-red-400"}
      `}>
        <div className="text-6xl mb-4">{isSuccess ? "🎉" : "🤔"}</div>
        <h2 className={`text-2xl font-black uppercase tracking-wider mb-2 ${isSuccess ? "text-green-500" : "text-red-500"}`}>
          {title}
        </h2>
        <p className="text-slate-600 font-medium text-lg mb-8 leading-relaxed">
          {message}
        </p>
        <Button
          onClick={onClose}
          className={`w-full py-6 text-lg rounded-xl font-bold ${isSuccess ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"}`}
        >
          SIAP!
        </Button>
      </div>
    </div>
  );
};

export default NotificationDialog;
