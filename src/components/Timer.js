import { useEffect } from "react"
import { useQuiz } from "../contexts/QuizContext"

export default function Timer() {

    const { onTick, secondsRemaining } = useQuiz()
    const minutes = Math.floor(secondsRemaining / 60)
    const seconds = secondsRemaining % 60


    useEffect(() => {
        const intervalId = setInterval(() => {
            onTick()
        }, 1000)

        return () => clearInterval(intervalId)
    }, [onTick])

    return (
        <div className="timer">
            {minutes < 10 && '0'}{minutes}:
            {seconds < 10 && '0'}{seconds}
        </div>
    )
}
