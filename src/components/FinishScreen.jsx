import { useQuiz } from "../context/QuizContext";

function FinishScreen() {
  const {
    points,
    maxPossiblePoints,
    highscore,
    dispatch,
    answeredQuestions,
    filteredQuestions: questions,
  } = useQuiz();
  const percentage = (points / maxPossiblePoints) * 100;
  let emoji;
  if (percentage === 100) emoji = "🏆";
  else if (percentage >= 80) emoji = "🎉";
  else if (percentage >= 50) emoji = "😊";
  else emoji = "😒";
  return (
    <>
      <div className="block"></div>
      <p className="result">
        <span>{emoji}</span>
        You scored <strong>{points}</strong> out of{" "}
        <strong>
          {maxPossiblePoints} ({Math.ceil(percentage)}%)
        </strong>
      </p>
      <p className="highscore">(Highscore: {highscore})</p>
      <button className="btn " onClick={() => dispatch({ type: "restart" })}>
        Restart
      </button>

      <div className="results">
        <h3>Review Answers:</h3>
        {questions.map((question, index) => {
          const userAnswer = answeredQuestions[index];
          const isCorrect = userAnswer === question.correctOption;
          return (
            <div key={index} className="review-question">
              <h4>{question.question}</h4>
              <p className="uans">
                Your answer: {question.options[userAnswer]}{" "}
                {isCorrect ? "✅" : "❌"}
              </p>
              {!isCorrect && (
                <p className="correctans">
                  Correct answer: {question.options[question.correctOption]}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
export default FinishScreen;
