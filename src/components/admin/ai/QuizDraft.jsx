// Daftar soal draft dengan kunci jawaban. Soal pertama terbuka, sisanya bisa dibuka.
import { useState } from "react";

function QuizDraft({ questions }) {
  const [open, setOpen] = useState(() => new Set(["q1"]));

  const toggle = (id) =>
    setOpen((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });

  return (
    <ol className="cms-quiz-draft">
      {questions.map((item, index) => {
        const expanded = open.has(item.id);
        return (
          <li key={item.id} className="cms-quiz-item">
            <button type="button" className="cms-quiz-toggle" aria-expanded={expanded} onClick={() => toggle(item.id)}>
              <strong>Question {index + 1}</strong>
              <span className="cms-muted">{expanded ? "Hide ▴" : "Show ▾"}</span>
            </button>
            {expanded && (
              <div className="cms-quiz-body">
                <p><strong>{item.question}</strong></p>
                <ul>
                  {item.options.map((option) => (
                    <li key={option.id} className={option.id === item.answerId ? "is-answer" : ""}>
                      <b>{option.id}</b> {option.text}
                      {option.id === item.answerId && <span className="cms-key">✓ Answer key</span>}
                    </li>
                  ))}
                </ul>
                <p className="cms-muted">Explanation: {item.explanation}</p>
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

export default QuizDraft;
