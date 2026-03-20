import { useEffect, useState } from 'react'
import './App.css'
import q from "../q.json"

function App() {

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(30);


const handleReset = () => {
  setCurrentQuestion(0);
  setScore(0);
  setShowScore(false);
  setTimeRemaining(30);
}


useEffect(() => {
  if (timeRemaining === 0) {
    handleNextQuestion();
    setTimeRemaining(30);
  }

  const timer = setInterval(() => {
    setTimeRemaining(prevTime => prevTime - 1);
  }, 1000);

  return () => clearInterval(timer);
}, [timeRemaining]);  

  const handleAnswerClick = (option) => {
    if (option === q[currentQuestion].answer) {
      setScore(score + 1);
    }

    if (currentQuestion < q.length - 1) {
      setCurrentQuestion(prevQuestion => prevQuestion  + 1);
      setTimeRemaining(30);
    } else {
      setShowScore(true);
    }
  };




  const handleNextQuestion = () => {



    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < q.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };


  return (
    <>
        <div className='quizapp'>

{showScore ? (<div className='score-section' >
  <h2> your score is: {score}/{q.length} </h2>
    <button onClick={handleReset}>Reset Quiz</button>
</div>) :   <div className='quizapp-section' > 
          <h2>Quiz {currentQuestion + 1}</h2>
          <p>{q[currentQuestion].question}</p>
          <div className='options'> 
            {
              q[currentQuestion].options.map((options, index) => (
                <button key={index} onClick={()=>handleAnswerClick(options)}>{options}</button>
              ))
            }
          </div>
          <div className='timer'>Time Remaining:<span> {timeRemaining} </span>seconds</div>
        </div>


}
      
        </div>
        
         
    </>
  )
}

export default App
