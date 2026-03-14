import { useReducer } from "react"

const initialState = { amount: 0, balance: 500 }

function reducer(state, action) {
    console.log(state, action)

    switch (action.type) {
        case 'input':
            return !isNaN(action.payload) ? { ...state, amount: action.payload } : state

        case 'deposit':
            return { ...state, amount: 0, balance: state.balance + state.amount }

        case 'withdraw':
            return { ...state, amount: 0, balance: state.balance - state.amount < 0 ? 0 : state.balance - state.amount }

        default:
            throw new Error("Unknown action type");
    }
}

export default function Banking() {
    const [state, dispatch] = useReducer(reducer, initialState)
    const { amount, balance } = state

    return (
        <div className="counter">
            <div>
                <button
                    onClick={() => dispatch({ type: 'deposit' })}
                >
                    Deposit
                </button>

                <input
                    value={amount}
                    onChange={(e) => dispatch({ type: 'input', payload: Number(e.target.value) })}
                />

                <button
                    onClick={() => dispatch({ type: 'withdraw' })}
                >
                    Withdraw
                </button>
            </div>

            <p>BALANCE: {balance}</p>
        </div>
    )
}