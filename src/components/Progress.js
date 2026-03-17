export default function Progress({ answer, currentIndex, numQuestions, points, totalPossiblePoints }) {

    return (
        <header className="progress">
            <progress
                max={numQuestions}
                // value={answer !== null
                //     ? currentIndex + 1
                //     : currentIndex}
                value={currentIndex + Number(answer !== null)}
            />

            <p>Question <strong>{currentIndex + 1}</strong> / {numQuestions}</p>
            <p>Question <strong>{points}</strong> / {totalPossiblePoints} points</p>
        </header>
    )
}
