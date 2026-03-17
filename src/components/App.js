import '../App.css';
import { useEffect, useReducer } from 'react';
import { useKey } from './useKey';

import Header from './Header';
import Main from './Main';
import Loader from './Loader';
import Error from './Error';
import StartScreen from './StartScreen';
import Question from './Question';
import NextButton from './NextButton';
import Progress from './Progress';
import FinishScreen from './FinishScreen';
import Timer from './Timer';
import Footer from './Footer';

const SECS_PER_QUESTION = 20

const initialState = {
  questions: [],

  // 'loading', 'error', 'ready', 'active', 'finished'
  status: 'loading',
  currentIndex: 0,
  answer: null,
  points: 0,
  highScore: 0,
  secondsRemaining: null,
}


function reducer(state, action) {

  switch (action.type) {
    case 'dataReceived':
      return {
        ...state,
        questions: action.payload,
        status: 'ready'
      }

    case 'dataFailed':
      return {
        ...state, status: 'error'
      }

    case 'startGame':
      return {
        ...state,
        status: 'active',
        secondsRemaining: state.questions.length * SECS_PER_QUESTION,
      }

    case 'newAnswer':
      const curQuestion = state.questions[state.currentIndex]

      return {
        ...state,
        answer: action.payload,
        points: curQuestion.correctOption === action.payload
          ? state.points + curQuestion.points
          : state.points,
      }

    case 'nextQuestion':
      return {
        ...state,
        currentIndex: state.currentIndex + 1,
        answer: null,
      }

    case 'finish':
      return {
        ...state,
        status: 'finished',
        highScore: state.points > state.highScore ? state.points : state.highScore
      }

    case 'restart':
      return {
        ...state,
        answer: null,
        currentIndex: 0,
        points: 0,
        secondsRemaining: null,
        status: 'ready',
      }

    case 'timer':
      return {
        ...state,
        secondsRemaining: state.secondsRemaining - 1,
        status: state.secondsRemaining === 0 ? 'finished' : state.status,
      }


    default:
      throw new Error("Unknown action");

  }
}

function init(initial) {
  const savedHighScore = JSON.parse(localStorage.getItem('highscore')) || 0

  return {
    ...initial,
    highScore: savedHighScore
  }
}


export default function App() {
  const [
    { questions, status, currentIndex, answer, points, highScore, secondsRemaining }, dispatch
  ] = useReducer(reducer, initialState, init)

  console.log(highScore)

  const numQuestions = questions.length
  const totalPossiblePoints = questions.reduce((prevSum, curItem) => prevSum + curItem.points, 0)

  useKey('Enter',
    currentIndex < numQuestions - 1
      ? () => { dispatch({ type: 'nextQuestion' }) }
      : () => { dispatch({ type: 'finish' }) }
    , answer)

  useEffect(() => {
    fetch(`http://localhost:9000/questions`)
      .then(res => res.json())
      .then(data => dispatch({ type: 'dataReceived', payload: data }))
      .catch(err => dispatch({ type: 'dataFailed' }))
  }, [dispatch])

  useEffect(() => {
    localStorage.setItem('highscore', JSON.stringify(highScore))
    console.log('saved HScore')
  }, [highScore])

  return (
    <div className='app'>
      <Header />

      <Main>
        {status === 'loading' ? <Loader /> : null}
        {status === 'error' ? <Error /> : null}
        {status === 'ready' ? <StartScreen numQuestions={numQuestions} dispatch={dispatch} /> : null}
        {status === 'active'
          ?
          <>
            <Progress
              numQuestions={numQuestions}
              currentIndex={currentIndex}
              points={points}
              questions={questions}
              totalPossiblePoints={totalPossiblePoints}
              answer={answer} />

            <Question
              question={questions[currentIndex]}
              dispatch={dispatch}
              answer={answer} />

            <Footer>
              <Timer
                dispatch={dispatch}
                secondsRemaining={secondsRemaining} />

              <NextButton
                answer={answer}
                dispatch={dispatch}
                currentIndex={currentIndex}
                numQuestions={numQuestions} />
            </Footer>
          </>
          : null}

        {status === 'finished'
          ? <FinishScreen points={points} totalPossiblePoints={totalPossiblePoints} highScore={highScore} dispatch={dispatch} />
          : null}

      </Main>

    </div>
  )
}