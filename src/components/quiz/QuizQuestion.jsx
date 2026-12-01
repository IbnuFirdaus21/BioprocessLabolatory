import { useEffect, useRef } from "react";
import CountdownBar from "./CountdownBar";
import { AUTO_NEXT_MS } from "../../hooks/useQuiz";

function optionState(optionId, selectedId, feedback) {
  if (!feedback) return optionId === selectedId ? "is-selected" : "";
  if (optionId === feedback.correctOptionId) return "is-correct";
  return optionId === selectedId ? "is-wrong" : "";
}

function QuizQuestion({ question, index, total, selectedId, feedback, failed, onAnswer }) {
  const correctOption = question.options.find((o) => o.id === feedback?.correctOptionId);
  const progressRef = useRef(null);
  const footerRef = useRef(null);

  // Di layar kecil, pastikan pembahasan terlihat sebelum hitung mundur habis
  useEffect(() => {
    if (feedback) footerRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [feedback]);

  // Soal baru: kembali ke atas bila bagian atasnya sudah tergulung
  useEffect(() => {
    const node = progressRef.current;
    if (index > 0 && node.getBoundingClientRect().top < 80) {
      node.scrollIntoView({ block: "start", behavior: "smooth" });
    }
  }, [index]);

  return (
    <>
      <div className="quiz-top" ref={progressRef}>
        <p className="quiz-progress-label">Question {index + 1} of {total}</p>
        <div className="quiz-progress" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={i <= index ? "is-done" : ""} />
          ))}
        </div>
      </div>

      {/* key membuat animasi masuk diputar ulang di tiap soal */}
      <div className="study-panel quiz-card" key={question.id}>
        <p className="quiz-number">QUESTION {index + 1}</p>
        <p className="quiz-question">{question.question}</p>

        {question.options.map((option) => {
          const state = optionState(option.id, selectedId, feedback);
          return (
            <button
              key={option.id}
              type="button"
              className={`quiz-option ${state}`}
              aria-pressed={option.id === selectedId}
              disabled={Boolean(feedback)}
              onClick={() => onAnswer(option.id)}
            >
              <span className="quiz-letter">{option.id}</span>
              <span className="quiz-text">{option.text}</span>
              {state === "is-correct" && <span className="quiz-tag">✓ Correct answer</span>}
              {state === "is-wrong" && <span className="quiz-tag">× Your answer</span>}
            </button>
          );
        })}

        {failed && (
          <p className="quiz-bad" role="alert">Could not check your answer. Please tap it again.</p>
        )}

        {feedback && (
          <div className="quiz-footer" ref={footerRef}>
            <div className="quiz-feedback" role="status">
              <p className={feedback.correct ? "quiz-good" : "quiz-bad"}>
                {feedback.correct ? "Correct!" : "Not quite."}
              </p>
              <p>
                {feedback.correct
                  ? `Explanation: ${feedback.explanation}`
                  : `Correct answer: ${correctOption.id}. ${correctOption.text}. ${feedback.explanation}`}
              </p>
              <p className="study-note">AI-generated, may contain mistakes. Watch the video for the details.</p>
            </div>
            <CountdownBar
              duration={AUTO_NEXT_MS}
              label={index + 1 >= total ? "Showing your results…" : "Next question…"}
            />
          </div>
        )}
      </div>
    </>
  );
}

export default QuizQuestion;
