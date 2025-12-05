import { WordMagnetItem } from "../interface/word-magnet";

const SENTENCES = [
  "SETIAP HARI ADALAH KESEMPATAN BARU UNTUK BELAJAR HAL BARU",
  "JANGAN LUPA MINUM AIR PUTIH BIAR TETAP FOKUS",
  "KUCING ADALAH HEWAN PELIHARAAN YANG PALING MENGGEMASKAN",
  "BELAJAR CODING ITU SEPERTI MENYUSUN PUZZLE DIGITAL",
  "SEMANGAT PAGI SEMOGA HARI INI MENYENANGKAN",
  "LIBURAN KE PANTAI ADALAH OBAT STRES PALING AMPUH",
  "MEMBACA BUKU DAPAT MEMBUKA JENDELA DUNIA",
  "KESEHATAN ADALAH HARTA YANG PALING BERHARGA",
  "SUKSES BUTUH PROSES TIDAK ADA YANG INSTAN",
  "PELANGI MUNCUL SETELAH HUJAN TURUN"
];

export const getRandomSentence = (): string => {
  const randomIndex = Math.floor(Math.random() * SENTENCES.length);
  return SENTENCES[randomIndex];
};

export const shuffleWords = (sentence: string): WordMagnetItem[] => {
  const words = sentence.split(" ");
  return words
    .map((word, index) => ({
      id: `word-${index}-${Math.random().toString(36).substr(2, 9)}`,
      text: word,
      isCorrectPosition: false,
    }))
    .sort(() => Math.random() - 0.5);
};

export const checkAnswer = (
  currentOrder: WordMagnetItem[],
  targetSentence: string
): boolean => {
  const currentSentence = currentOrder.map((item) => item.text).join(" ");
  return currentSentence === targetSentence;
};
