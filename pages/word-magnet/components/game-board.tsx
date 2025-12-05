import React from "react";
import WordTile from "./word-tile";
import { WordMagnetItem } from "../interface/word-magnet";

interface GameBoardProps {
  words: WordMagnetItem[];
  setWords: React.Dispatch<React.SetStateAction<WordMagnetItem[]>>;
}

const GameBoard: React.FC<GameBoardProps> = ({ words, setWords }) => {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    e.dataTransfer.setData("text/plain", index.toString());
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>, toIndex: number) => {
    e.preventDefault();
    const fromIndex = parseInt(e.dataTransfer.getData("text/plain"));
    if (fromIndex === toIndex) return;

    const newWords = [...words];
    const [movedItem] = newWords.splice(fromIndex, 1);
    newWords.splice(toIndex, 0, movedItem);
    setWords(newWords);
  };

  return (
    <div className="flex flex-wrap justify-center items-center gap-4 p-10 min-h-[300px] max-w-4xl w-full bg-white/40 backdrop-blur-md rounded-[30px] border-4 border-dashed border-white/80 shadow-inner">
      {words.map((word, index) => (
        <WordTile
          key={word.id}
          index={index}
          item={word}
          onDragStart={handleDragStart}
          onDrop={handleDrop}
        />
      ))}
    </div>
  );
};

export default GameBoard;
