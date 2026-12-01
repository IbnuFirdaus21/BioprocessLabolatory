// Progress bar hitung mundur menuju soal berikutnya (hanya tampilan, timernya di useQuiz)
function CountdownBar({ duration, label }) {
  return (
    <div className="quiz-countdown">
      <p className="study-note">{label}</p>
      <div className="quiz-countdown-track" aria-hidden="true">
        <span style={{ "--countdown": `${duration}ms` }} />
      </div>
    </div>
  );
}

export default CountdownBar;
