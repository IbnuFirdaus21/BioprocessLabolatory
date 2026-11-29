import { useState } from "react";
import { Link } from "react-router-dom";

const POINTS_PER_CORRECT = 10;

// Batas kategori belum ditentukan di Figma maupun SRS, ubah di sini bila perlu
function getTier(ratio) {
  if (ratio >= 0.8) return { key: "best", badge: "BEST SCORE", title: "Congratulations!", text: "You have completed the quiz!" };
  if (ratio >= 0.5) return { key: "good", badge: "GOOD SCORE", title: "Nice effort!", text: "Review the video to improve your score." };
  return { key: "low", badge: "KEEP PRACTICING", title: "Keep going!", text: "Watch the video again and retry the quiz." };
}

function formatTime(ms) {
  const seconds = Math.round(ms / 1000);
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

function QuizResult({ material, answers, totalMs, onRestart }) {
  const [shareNote, setShareNote] = useState("");
  const total = answers.length;
  const correct = answers.filter((a) => a.correct).length;
  const points = correct * POINTS_PER_CORRECT;
  const tier = getTier(correct / total);
  const quizName = `Module ${material.number} – ${material.name}`;
  const fastest = Math.min(...answers.map((a) => a.ms));

  async function share() {
    const text = `I answered ${correct} out of ${total} on the ${quizName} practice quiz.`;
    try {
      if (navigator.share) await navigator.share({ text });
      else {
        await navigator.clipboard.writeText(text);
        setShareNote("Copied to clipboard.");
      }
    } catch (error) {
      if (error.name !== "AbortError") setShareNote("Could not share the result.");
    }
  }

  return (
    <>
      <div>
        <h1 className="quiz-done-title"><span>Quiz</span> completed!</h1>
        <p className="study-muted">Practice mode. These points do not count toward your official score.</p>
      </div>

      <div className={`result-hero result-${tier.key}`}>
        <div className="result-ring" style={{ "--ratio": `${(correct / total) * 360}deg` }}>
          <span><strong>{correct}</strong>/{total}</span>
        </div>
        <div>
          <p className="result-points">+{points} Points</p>
          <p>You answered {correct} out of {total} questions.</p>
          <p className="study-note">Quiz: {quizName}</p>
        </div>
        <span className="result-badge">{tier.badge}</span>
      </div>

      <div className="result-chips">
        <p>✓<br />{formatTime(totalMs)} minutes</p>
        <p className="is-main">✓<br />{quizName}</p>
        <p>✓<br />{total} questions</p>
      </div>

      <p className="result-count">✓ {correct} Correct answers &nbsp;&nbsp; ✕ {total - correct} Wrong answers</p>

      <div className="study-panel">
        <p className="quiz-number">YOUR ANSWERS</p>
        <p><span className="quiz-good">{tier.title}</span> {tier.text}</p>
        <ul className="result-grid">
          {answers.map((answer, i) => (
            <li key={i}>
              Question {i + 1}
              <span className={answer.correct ? "result-yes" : "result-no"} aria-label={answer.correct ? "correct" : "wrong"}>
                {answer.correct ? "✓" : "✕"}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="study-panel">
        <div>
          <h2>Short statistics</h2>
          <p className="study-muted">Overall statistics for this quiz.</p>
        </div>
        <dl className="result-stats">
          <div><dt>Time spent</dt><dd>{formatTime(totalMs)}</dd></div>
          <div><dt>Fastest answer</dt><dd>{formatTime(fastest)}</dd></div>
          <div><dt>Correct on first try</dt><dd>{correct}</dd></div>
          <div><dt>Points earned</dt><dd>+{points}</dd></div>
        </dl>
      </div>

      <div className="result-actions">
        <button type="button" className="btn-study btn-study-outline" onClick={onRestart}>Start over</button>
        <Link className="btn-study" to={`/material/${material.id}`}>Back to material</Link>
      </div>
      <button type="button" className="result-share" onClick={share}>Share my results</button>
      <p className="result-count" role="status">{shareNote}</p>
    </>
  );
}

export default QuizResult;
