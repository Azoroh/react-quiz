import { useQuiz } from "../contexts/QuizContext"

export default function Options() {
    const { questions, currentIndex, answer, onAnswer } = useQuiz()

    const question = questions[currentIndex]
    const hasAnswered = answer !== null

    return (
        <ul className="options">
            {question?.options.map((option, i) =>
                <button
                    disabled={hasAnswered}
                    className={
                        `btn btn-option 
                        ${i === answer ? 'answer' : ''}
                        ${hasAnswered
                            ? i === question.correctOption
                                ? 'correct'
                                : 'wrong'
                            : ''
                        }`}

                    key={option}
                    onClick={() => onAnswer(i)}
                >
                    {option}
                </button>
            )
            }
        </ul >
    )
}
