import { useQuiz } from "../contexts/QuizContext"
import Options from "./Options"

export default function Question() {
    const { questions, currentIndex } = useQuiz()

    return (
        <div>
            <h4>{questions[currentIndex]?.question}</h4>
            <Options />
        </div>
    )
}

