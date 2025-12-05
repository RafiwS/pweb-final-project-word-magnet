import React, { useState, useEffect } from "react";
import GameBoard from "./components/game-board";
import PauseDialog from "./components/pause-dialog";
import ExitConfirmation from "./components/exit-confirmation";
import NotificationDialog from "./components/notification-dialog";
import { shuffleWords, checkAnswer, getRandomSentence } from "./utils/word-magnet-helper";
import { WordMagnetItem } from "./interface/word-magnet";
import { Button } from "@/components/ui/button";
import { PauseCircle, ArrowRight, CheckCircle2 } from "lucide-react";

const WordMagnetGame: React.FC = () => {
  const [targetSentence, setTargetSentence] = useState("");
  const [words, setWords] = useState<WordMagnetItem[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [gameStatus, setGameStatus] = useState<"playing" | "won">("playing");

  const [notification, setNotification] = useState<{
    isOpen: boolean;
    type: "success" | "error";
    title: string;
    message: string;
  }>({
    isOpen: false,
    type: "success",
    title: "",
    message: ""
  });

  const startNewLevel = () => {
    const newSentence = getRandomSentence();
    setTargetSentence(newSentence);
    setWords(shuffleWords(newSentence));
    setGameStatus("playing");
    setNotification(prev => ({ ...prev, isOpen: false }));
  };

  useEffect(() => {
    startNewLevel();
  }, []);

  const handleCheckAnswer = () => {
    const isCorrect = checkAnswer(words, targetSentence);
    if (isCorrect) {
      setGameStatus("won");
      setNotification({
        isOpen: true,
        type: "success",
        title: "Luar Biasa!",
        message: "Susunan kalimatmu sudah tepat. Siap untuk tantangan berikutnya?"
      });
    } else {
      setNotification({
        isOpen: true,
        type: "error",
        title: "Kurang Tepat",
        message: "Sepertinya masih ada kata yang tertukar. Coba periksa lagi ya."
      });
    }
  };

  const handleNotificationClose = () => {
    if (gameStatus === "won") {
      startNewLevel();
    } else {
      setNotification({ ...notification, isOpen: false });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 font-sans flex flex-col items-center py-10 px-4">
      <header className="w-full max-w-4xl flex justify-between items-center mb-10">
        <h1 className="text-4xl font-extrabold text-blue-600 tracking-tight drop-shadow-sm">
          ✨ Susun Kata
        </h1>
        <Button
          variant="outline"
          onClick={() => setIsPaused(true)}
          className="border-blue-600 text-blue-600 hover:bg-blue-50 gap-2"
        >
          <PauseCircle className="w-4 h-4" />
          Menu
        </Button>
      </header>

      <div className="mb-8 bg-white p-6 rounded-2xl shadow-sm text-center max-w-3xl w-full border border-blue-100">
        <p className="text-slate-600 text-lg font-medium">
          Geser kotak-kotak di bawah ini untuk menyusun kalimat yang benar.
        </p>
      </div>

      <GameBoard words={words} setWords={setWords} />

      <div className="mt-10">
        <Button
          size="lg"
          onClick={gameStatus === "won" ? startNewLevel : handleCheckAnswer}
          className={`
            text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-200 transform hover:-translate-y-1 gap-2
            ${gameStatus === "won" ? "bg-green-500 hover:bg-green-600" : "bg-blue-500 hover:bg-blue-600"}
          `}
        >
          {gameStatus === "won" ? (
            <>Soal Berikutnya <ArrowRight className="w-5 h-5" /></>
          ) : (
            <>Cek Jawaban <CheckCircle2 className="w-5 h-5" /></>
          )}
        </Button>
      </div>

      <PauseDialog
        isOpen={isPaused}
        onResume={() => setIsPaused(false)}
        onExit={() => {
          setIsPaused(false);
          setShowExitConfirm(true);
        }}
      />

      <ExitConfirmation
        isOpen={showExitConfirm}
        onConfirm={() => window.location.href = "/"}
        onCancel={() => setShowExitConfirm(false)}
      />

      <NotificationDialog
        isOpen={notification.isOpen}
        type={notification.type}
        title={notification.title}
        message={notification.message}
        onClose={handleNotificationClose}
      />
    </div>
  );
};

export default WordMagnetGame;
