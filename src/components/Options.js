export default function Options({ question, dispatch, answer }) {

    // const [answer, setAnswer] = useState(null)
    // const correct = answer === question.correctOption

    // function handleAnswer(i) {
    //     setAnswer(answer => answer === i ? null : i)
    //     // setAnswer(i)
    // }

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
                    onClick={() => dispatch({ type: 'newAnswer', payload: i })}
                >
                    {option}
                </button>
            )
            }
        </ul >
    )
}
