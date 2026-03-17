// import NextButton from "./NextButton"

export default function FinishScreen({ points, totalPossiblePoints, highScore, dispatch }) {
    const percentage = (points / totalPossiblePoints) * 100

    console.log(localStorage.getItem('highScore'))

    return (
        <>
            <p className="result">

                <span>
                    {emoji(percentage)}
                </span>
                You scored <strong>{points}</strong> out of {totalPossiblePoints} ({Math.ceil(percentage)}%)

            </p>
            <p className="highscore">
                (Highscore: {highScore} points)
            </p>

            <button
                className="btn btn-ui"
                onClick={() => dispatch({ type: 'restart' })}
            >
                Restart Quiz
            </button>
        </>
    )
}

function emoji(percent) {
    if (percent === 100) return '🎖️'
    if (percent >= 80 && percent < 100) return '🎉'
    if (percent >= 50 && percent < 80) return '😊'
    if (percent > 0 && percent < 50) return '😑'
    if (percent === 0) return '🤦🏾'

}
