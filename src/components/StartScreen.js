import { useQuiz } from "../contexts/QuizContext"

export default function StartScreen() {
    const { questions, onStart } = useQuiz()

    return (
        <div className="start">
            <h2>Welcome to The React Quiz!</h2>
            <h3>{questions.length} questions to test your React knowledge</h3>

            <button onClick={onStart} className="btn btn-ui">Let's start</button>
        </div>
    )
}
