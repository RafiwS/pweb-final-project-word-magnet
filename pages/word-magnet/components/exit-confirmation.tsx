import React from "react";
import { Button } from "@/components/ui/button";

interface ExitConfirmationProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const ExitConfirmation: React.FC<ExitConfirmationProps> = ({ isOpen, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  const handleExit = async () => {
    try {
      await fetch("http://localhost:3000/api/play-count", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ game: "word-magnet" }),
      });
    } catch (error) {
      console.error(error);
    } finally {
      onConfirm();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <div className="bg-white p-8 rounded-2xl text-center max-w-md w-full border-4 border-red-100">
        <h3 className="text-2xl font-bold text-slate-800 mb-2">Yakin mau nyerah? 🥺</h3>
        <p className="text-slate-500 mb-8">Sayang banget loh, progress kamu bakal ilang.</p>
        <div className="flex gap-4 justify-center">
          <Button
            variant="destructive"
            onClick={handleExit}
            className="px-6"
          >
            Iya, Udahan
          </Button>
          <Button
            variant="secondary"
            onClick={onCancel}
            className="px-6"
          >
            Gak Jadi
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ExitConfirmation;
