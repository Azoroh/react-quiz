import { useQuiz } from "../contexts/QuizContext"

export default function NextButton() {
    const { answer, currentIndex, questions, onNext, onFinish } = useQuiz()

    if (answer === null) return

    return (
        <button className="btn btn-ui"
            onClick={
                currentIndex < questions.length - 1
                    ? () => onNext()
                    : () => onFinish()
            }
        >
            {currentIndex < questions.length - 1
                ? 'Next'
                : 'Finish'
            }
        </button>
    )
}
