// Edit soal: teks soal, empat pilihan, kunci jawaban, dan penjelasan
function QuizEditor({ questions, onChange, errors }) {
  const update = (index, changes) => onChange(questions.map((q, i) => (i === index ? { ...q, ...changes } : q)));
  const updateOption = (index, optionId, text) =>
    update(index, { options: questions[index].options.map((o) => (o.id === optionId ? { ...o, text } : o)) });

  function addQuestion() {
    const id = `q${Date.now()}`;
    onChange([...questions, { id, question: "", options: ["A", "B", "C", "D"].map((o) => ({ id: o, text: "" })), answerId: "A", explanation: "" }]);
  }

  return (
    <div className="cms-quiz-editor">
      {questions.map((item, index) => (
        <fieldset key={item.id} className="cms-box cms-question">
          <legend>Question {index + 1}</legend>
          <textarea
            className="cms-input"
            rows="2"
            aria-label={`Question ${index + 1} text`}
            aria-invalid={errors[item.id] ? true : undefined}
            value={item.question}
            onChange={(e) => update(index, { question: e.target.value })}
          />
          {item.options.map((option) => (
            <div key={option.id} className="cms-option">
              <input
                type="radio"
                name={`answer-${item.id}`}
                aria-label={`Correct answer for question ${index + 1}: ${option.id}`}
                checked={item.answerId === option.id}
                onChange={() => update(index, { answerId: option.id })}
              />
              <b>{option.id}</b>
              <input
                className="cms-input"
                aria-label={`Question ${index + 1} option ${option.id}`}
                value={option.text}
                onChange={(e) => updateOption(index, option.id, e.target.value)}
              />
            </div>
          ))}
          <textarea
            className="cms-input"
            rows="2"
            placeholder="Explanation"
            aria-label={`Question ${index + 1} explanation`}
            value={item.explanation}
            onChange={(e) => update(index, { explanation: e.target.value })}
          />
          <div className="cms-row">
            <span className="cms-muted">The selected circle is the answer key.</span>
            <span className="cms-spacer" />
            <button type="button" className="cms-button is-small" disabled={questions.length === 1} onClick={() => onChange(questions.filter((_, i) => i !== index))}>
              Remove
            </button>
          </div>
          {errors[item.id] && <p className="cms-error" role="alert">{errors[item.id]}</p>}
        </fieldset>
      ))}
      <button type="button" className="cms-button is-small" onClick={addQuestion}>+ Add question</button>
    </div>
  );
}

export default QuizEditor;
