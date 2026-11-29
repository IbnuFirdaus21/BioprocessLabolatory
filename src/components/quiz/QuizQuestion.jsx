function optionState(optionId, selectedId, feedback) {
  if (!feedback) return optionId === selectedId ? "is-selected" : "";
  if (optionId === feedback.correctOptionId) return "is-correct";
  return optionId === selectedId ? "is-wrong" : "";
}

function QuizQuestion({ question, index, total, selectedId, feedback, onSelect, onSubmit, onNext }) {
  const correctOption = question.options.find((o) => o.id === feedback?.correctOptionId);

  return (
    <>
      <div>
        <p className="quiz-progress-label">Question {index + 1} of {total}</p>
        <div className="quiz-progress" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <span key={i} className={i <= index ? "is-done" : ""} />
          ))}
        </div>
      </div>

      <div className="study-panel">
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
              onClick={() => onSelect(option.id)}
            >
              <span className="quiz-letter">{option.id}</span>
              <span className="quiz-text">{option.text}</span>
              {state === "is-correct" && <span className="quiz-tag">✓ Correct answer</span>}
              {state === "is-wrong" && <span className="quiz-tag">× Your answer</span>}
            </button>
          );
        })}

        {feedback && (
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
        )}

        <div className="quiz-actions">
          {feedback ? (
            <button type="button" className="btn-study" onClick={onNext}>
              {index + 1 >= total ? "See results →" : "Next question →"}
            </button>
          ) : (
            <button type="button" className="btn-study" disabled={!selectedId} onClick={onSubmit}>
              Submit answer
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export default QuizQuestion;
