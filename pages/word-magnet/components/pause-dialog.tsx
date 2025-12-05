import React from "react";
import { Button } from "@/components/ui/button";
import { Play, LogOut } from "lucide-react";

interface PauseDialogProps {
  isOpen: boolean;
  onResume: () => void;
  onExit: () => void;
}

const PauseDialog: React.FC<PauseDialogProps> = ({ isOpen, onResume, onExit }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white p-10 rounded-[30px] text-center min-w-[350px] border-8 border-blue-100 shadow-2xl">
        <h2 className="text-3xl font-bold text-slate-700 mb-8">⏸ Lagi Santai Dulu</h2>
        <div className="flex flex-col gap-4">
          <Button
            onClick={onResume}
            className="bg-green-500 hover:bg-green-600 text-white text-lg py-6 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <Play className="w-5 h-5 fill-current" /> Lanjut Gas!
          </Button>
          <Button
            variant="destructive"
            onClick={onExit}
            className="bg-red-500 hover:bg-red-600 text-white text-lg py-6 rounded-xl font-bold flex items-center justify-center gap-2"
          >
            <LogOut className="w-5 h-5" /> Keluar Aja
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PauseDialog;
