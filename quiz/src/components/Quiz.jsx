import React, { useState } from 'react'
import Question from './Question'
import QuizResults from './QuizResults';

export default function Quiz({questions, setScreen, setRestartButtonPressed}) {

    const [currentIndex, setCurrentIndex] = useState(0);
    const [passedAnswers, setPassedAnswers] = useState([]);

    if (!questions || questions.length === 0) {
    return (
      <div className="loader-container">
        <div class="loader"></div>
      </div>
      );
    }

    if(questions.length === currentIndex){
      return(
        <QuizResults questions={questions} passedAnswers={passedAnswers} setScreen={setScreen} setRestartButtonPressed={setRestartButtonPressed}  />
      )
    }

    return (
      <div className="quiz-container">
        <Question question={questions[currentIndex]} setCurrentIndex={setCurrentIndex} currentIndex={currentIndex} setPassedAnswers={setPassedAnswers} />
      </div>
    )
}
