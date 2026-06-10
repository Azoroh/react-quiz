import React, { useReducer } from "react";

const initial = {
  balance: 0,
  loan: 0,
  isActive: false,
};

function reducer(state, action) {
  if (!state.isActive && action.type !== "openAccount") return state;

  switch (action.type) {
    case "openAccount":
      return { ...state, balance: 500, isActive: true };

    case "deposit":
      return { ...state, balance: state.balance + action.payload };

    case "withdraw":
      return {
        ...state,
        balance:
          state.balance > 0 ? state.balance - action.payload : state.balance,
      };

    // case 'requestLoan':
    //     return { ...state, balance: state.loan > 0 ? state.balance : state.balance + 5000, loan: 5000 };
    case "requestLoan":
      if (state.loan > 0) return state;
      return { ...state, balance: state.balance + 5000, loan: 5000 };

    case "payLoan":
      return { ...state, loan: 0, balance: state.balance - state.loan };

    case "closeAccount":
      if (!state.loan && !state.balance) return initial;
      return state;

    default:
      throw new Error("Unknown event");
  }
}

export default function App() {
  const [{ balance, loan, isActive }, dispatch] = useReducer(reducer, initial);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>useReducer Bank Account</h1>

      <p>Balance: {balance}</p>
      <p>Loan: {loan}</p>

      <p>
        <button
          onClick={() => {
            dispatch({ type: "openAccount" });
          }}
          disabled={isActive}
        >
          Open account
        </button>
      </p>
      <p>
        <button
          onClick={() => {
            dispatch({ type: "deposit", payload: 150 });
          }}
          disabled={!isActive}
        >
          Deposit 150
        </button>
      </p>
      <p>
        <button
          onClick={() => {
            dispatch({ type: "withdraw", payload: 50 });
          }}
          disabled={!isActive}
        >
          Withdraw 50
        </button>
      </p>
      <p>
        <button
          onClick={() => {
            dispatch({ type: "requestLoan" });
          }}
          disabled={!isActive}
        >
          Request a loan of 5000
        </button>
      </p>
      <p>
        <button
          onClick={() => {
            dispatch({ type: "payLoan" });
          }}
          disabled={!isActive}
        >
          Pay loan
        </button>
      </p>
      <p>
        <button
          onClick={() => {
            dispatch({ type: "closeAccount" });
          }}
          disabled={!isActive}
        >
          Close account
        </button>
      </p>
    </div>
  );
}
