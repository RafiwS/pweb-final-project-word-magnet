import React from "react";
import { WordMagnetItem } from "../interface/word-magnet";
import { Card } from "@/components/ui/card";

interface WordTileProps {
  item: WordMagnetItem;
  index: number;
  onDragStart: (e: React.DragEvent<HTMLDivElement>, index: number) => void;
  onDrop: (e: React.DragEvent<HTMLDivElement>, index: number) => void;
}

const WordTile: React.FC<WordTileProps> = ({ item, index, onDragStart, onDrop }) => {
  return (
    <Card
      draggable
      onDragStart={(e) => {
        onDragStart(e, index);
        e.currentTarget.style.opacity = "0.5";
      }}
      onDragEnd={(e) => {
        e.currentTarget.style.opacity = "1";
      }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => onDrop(e, index)}
      className="
        bg-white border-2 border-slate-200 cursor-grab select-none
        px-6 py-3 rounded-xl shadow-sm hover:shadow-md transition-all active:cursor-grabbing
        text-slate-700 font-bold text-lg
      "
    >
      {item.text}
    </Card>
  );
};

export default WordTile;
