import { useQuiz } from "../contexts/QuizContext"

export default function Progress() {
    const { answer, currentIndex, questions, points, totalPossiblePoints } = useQuiz()
    return (
        <header className="progress">
            <progress
                max={questions.length}
                value={currentIndex + Number(answer !== null)}
            />

            <p>Question <strong>{currentIndex + 1}</strong> / {questions.length}</p>
            <p>Question <strong>{points}</strong> / {totalPossiblePoints} points</p>
        </header>
    )
}
