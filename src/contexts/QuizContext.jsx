import { createContext, useContext, useEffect, useReducer } from "react";
import { useKey } from "../components/useKey";

const QuizContext = createContext(null);

const SECS_PER_QUESTION = 20;

const initialState = {
  questions: [],

  // 'loading', 'error', 'ready', 'active', 'finished'
  status: "loading",
  currentIndex: 0,
  answer: null,
  points: 0,
  highScore: 0,
  secondsRemaining: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "dataReceived":
      return {
        ...state,
        questions: action.payload,
        status: "ready",
      };

    case "dataFailed":
      return {
        ...state,
        status: "error",
      };

    case "startGame":
      return {
        ...state,
        status: "active",
        secondsRemaining: state.questions.length * SECS_PER_QUESTION,
      };

    case "newAnswer":
      const curQuestion = state.questions[state.currentIndex];

      return {
        ...state,
        answer: action.payload,
        points:
          curQuestion.correctOption === action.payload
            ? state.points + curQuestion.points
            : state.points,
      };

    case "nextQuestion":
      return {
        ...state,
        currentIndex: state.currentIndex + 1,
        answer: null,
      };

    case "finish":
      return {
        ...state,
        status: "finished",
        highScore:
          state.points > state.highScore ? state.points : state.highScore,
      };

    case "restart":
      return {
        ...state,
        answer: null,
        currentIndex: 0,
        points: 0,
        secondsRemaining: null,
        status: "ready",
      };

    case "timer":
      return {
        ...state,
        secondsRemaining: state.secondsRemaining - 1,
        status: state.secondsRemaining === 0 ? "finished" : state.status,
      };

    default:
      throw new Error("Unknown action");
  }
}

export function QuizProvider({ children }) {
  const [
    {
      questions,
      status,
      currentIndex,
      answer,
      points,
      highScore,
      secondsRemaining,
    },
    dispatch,
  ] = useReducer(reducer, initialState, () => {
    const savedHighScore = JSON.parse(localStorage.getItem("highscore")) || 0;

    return {
      ...initialState, // ← use initialState, not 'initial'
      highScore: savedHighScore,
    };
  });

  const totalPossiblePoints = questions.reduce(
    (prevSum, curItem) => prevSum + curItem.points,
    0,
  );

  useEffect(() => {
    fetch(`http://localhost:9000/questions`)
      .then((res) => res.json())
      .then((data) => dispatch({ type: "dataReceived", payload: data }))
      .catch((err) => dispatch({ type: "dataFailed" }));
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem("highscore", JSON.stringify(highScore));
    // console.log('saved HScore')
  }, [highScore]);

  useKey(
    "Enter",
    currentIndex < questions.length - 1
      ? () => {
          dispatch({ type: "nextQuestion" });
        }
      : () => {
          dispatch({ type: "finish" });
        },
    answer,
  );

  return (
    <QuizContext.Provider
      value={{
        questions,
        status,
        currentIndex,
        answer,
        points,
        highScore,
        secondsRemaining,
        totalPossiblePoints,
        onStart: () => dispatch({ type: "startGame" }),
        onAnswer: (i) => dispatch({ type: "newAnswer", payload: i }),
        onTick: () => dispatch({ type: "timer" }),
        onNext: () => dispatch({ type: "nextQuestion" }),
        onFinish: () => dispatch({ type: "finish" }),
        onRestart: () => dispatch({ type: "restart" }),
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);
  if (!context) throw new Error("useQuiz must be used within the QuizProvider");

  return context;
}
