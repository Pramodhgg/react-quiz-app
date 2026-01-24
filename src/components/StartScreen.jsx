import { useQuiz } from "../context/QuizContext";

function StartScreen() {
  const { numQuestions, dispatch, level } = useQuiz();
  return (
    <div className="start">
      <h2>Welcome to the Quiz!</h2>
      <h3> {numQuestions} questions to test your React knowledge</h3>
      <div className="level-selection">
        <label>Select Difficulty Level: </label>
        <select
          id="level"
          onChange={(e) =>
            dispatch({ type: "setLevel", payload: e.target.value })
          }
          value={level}
        >
          <option value="all">All Levels</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "start" })}
      >
        Start Quiz
      </button>
    </div>
  );
}
export default StartScreen;
