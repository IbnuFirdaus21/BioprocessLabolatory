// Seluruh logika jalannya latihan soal: jawab, lanjut otomatis, hitung hasil, ulangi.
import { useCallback, useEffect, useRef, useState } from "react";
import { periksaJawaban } from "../services/materialService";

// Lama pembahasan tampil sebelum pindah soal. Ubah di sini saja.
export const AUTO_NEXT_MS = 3000;

export function useQuiz(materialId, questions) {
  const [index, setIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [failed, setFailed] = useState(false);
  const [answers, setAnswers] = useState([]); // [{ correct, ms }]
  const [totalMs, setTotalMs] = useState(null); // terisi = kuis selesai
  const questionAt = useRef(0);
  const busy = useRef(false);

  useEffect(() => {
    questionAt.current = Date.now();
  }, []);

  // Klik pada pilihan langsung dianggap sebagai jawaban final
  async function answer(optionId) {
    if (feedback || busy.current) return;
    busy.current = true;
    setSelectedId(optionId);
    setFailed(false);
    const ms = Date.now() - questionAt.current;
    try {
      const result = await periksaJawaban(materialId, questions[index].id, optionId);
      setFeedback(result);
      setAnswers((list) => [...list, { correct: result.correct, ms }]);
    } catch {
      setSelectedId(null);
      setFailed(true);
    } finally {
      busy.current = false;
    }
  }

  const next = useCallback(() => {
    if (index + 1 >= questions.length) {
      // Hanya waktu menjawab, jeda otomatis tidak ikut dihitung
      setTotalMs(answers.reduce((sum, item) => sum + item.ms, 0));
      return;
    }
    setIndex(index + 1);
    setSelectedId(null);
    setFeedback(null);
    questionAt.current = Date.now();
  }, [index, questions.length, answers]);

  // Pindah otomatis setelah jawaban tampil. Memakai timer, bukan akhir animasi CSS,
  // karena pengguna "reduce motion" durasi animasinya dipotong menjadi nyaris nol.
  useEffect(() => {
    if (!feedback || totalMs !== null) return undefined;
    const timer = setTimeout(next, AUTO_NEXT_MS);
    return () => clearTimeout(timer);
  }, [feedback, totalMs, next]);

  function restart() {
    setIndex(0);
    setSelectedId(null);
    setFeedback(null);
    setAnswers([]);
    setTotalMs(null);
    questionAt.current = Date.now();
  }

  return { index, selectedId, feedback, failed, answers, totalMs, answer, restart };
}
