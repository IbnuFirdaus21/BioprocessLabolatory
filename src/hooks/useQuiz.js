// Seluruh logika jalannya latihan soal: jawab, lanjut, hitung hasil, ulangi.
import { useEffect, useRef, useState } from "react";
import { periksaJawaban } from "../services/materialService";

export function useQuiz(materialId, questions) {
  const [index, setIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [failed, setFailed] = useState(false);
  const [answers, setAnswers] = useState([]); // [{ correct, ms }]
  const [totalMs, setTotalMs] = useState(null); // terisi = kuis selesai
  const startedAt = useRef(0);
  const questionAt = useRef(0);
  const busy = useRef(false);

  useEffect(() => {
    startedAt.current = Date.now();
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

  function next() {
    if (index + 1 >= questions.length) {
      setTotalMs(Date.now() - startedAt.current);
      return;
    }
    setIndex(index + 1);
    setSelectedId(null);
    setFeedback(null);
    questionAt.current = Date.now();
  }

  function restart() {
    setIndex(0);
    setSelectedId(null);
    setFeedback(null);
    setAnswers([]);
    setTotalMs(null);
    startedAt.current = Date.now();
    questionAt.current = Date.now();
  }

  return { index, selectedId, feedback, failed, answers, totalMs, answer, next, restart };
}
