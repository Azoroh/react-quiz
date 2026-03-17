export default function NextButton({ answer, dispatch, currentIndex, numQuestions, status }) {

    if (answer === null) return


    // if (currentIndex < numQuestions - 1) {
    //     return (
    //         <button
    //             className="btn btn-ui"
    //             onClick={() => dispatch({ type: 'nextQuestion' })}
    //         >
    //             Next
    //         </button>
    //     )
    // }
    // if (currentIndex === numQuestions - 1) {
    //     return (
    //         <button
    //             className="btn btn-ui"
    //             onClick={() => dispatch({ type: 'finish' })}
    //         >
    //             Finish
    //         </button>
    //     )
    // }
    // if (!currentIndex < numQuestions - 1 && currentIndex !== numQuestions - 1) {
    //     return (
    //         <button
    //             className="btn btn-ui"
    //             onClick={() => dispatch({ type: 'restart' })}
    //         >
    //             Restart Quiz
    //         </button>
    //     )
    // }


    return (
        <button className="btn btn-ui"
            onClick={
                currentIndex < numQuestions - 1
                    ? () => dispatch({ type: 'nextQuestion' })
                    : () => dispatch({ type: 'finish' })

            }
        >
            {currentIndex < numQuestions - 1
                ? 'Next'
                : 'Finish'
            }
        </button>
    )

    // if (currentIndex === numQuestions - 1) {
    //     return <button className="btn btn-ui"
    //         onClick={() => dispatch({ type: 'finish' })}
    //     >
    //         Finish
    //     </button>
    // }
}
