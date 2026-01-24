import Options from "./Options";

import { useQuiz } from "../context/QuizContext";

function Quetions() {
  const { dispatch, answer, filteredQuestions, index } = useQuiz();
  const question = filteredQuestions.at(index);
  return (
    <div>
      <h4>{question.question}</h4>
      <Options question={question} dispatch={dispatch} answer={answer} />
    </div>
  );
}
export default Quetions;
