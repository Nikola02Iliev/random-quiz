import React, { useEffect, useState } from 'react';
import MouseTracker from './MouseTracker';
import he from "he";

export default function Question({question, setCurrentIndex, currentIndex, setPassedAnswers}) {

  const [answers, setAnswers] = useState([]);
  const [questionColor, setQuestionColor] = useState("");
  
  

  const suffleAnswers = (answers) => {
    for(let i = answers.length - 1; i > 0; i--){
      const j = Math.floor(Math.random() * (i + 1));

      const temp = answers[i];
      answers[i] = answers[j];
      answers[j] = temp;
    }
  }

  
  useEffect(() => {
    if (question) {
      let allAnswers = [...question.incorrect_answers, question.correct_answer];
      suffleAnswers(allAnswers);
      setAnswers(allAnswers);
    }
    
    if (question.difficulty === "easy"){
      setQuestionColor("green");
    }

    if (question.difficulty === "medium"){
      setQuestionColor("yellow");
    }

    if (question.difficulty === "hard"){
      setQuestionColor("red");
    }

  }, [question]);

  
  return (
    <>
      {window.platform.os?.family === "Windows" && <MouseTracker />}
      <div className="question-container">
        <h3 style={{color:questionColor}}>Question {currentIndex + 1}.</h3>
        <h4>{he.decode(String(question.question))}</h4>
        <h5>{he.decode(String(question.category))}</h5>
      <div className="answers-container">
        {
          answers.map((answer, index) => {
            return(
            <React.Fragment key={index}>
              <div className={window.platform.os?.family === "Windows" ? "answer-pc" : "answer-mobile"} onClick={() => {
                const decodedAnswer = `${he.decode(answer)}`;
                setPassedAnswers(prev => [...prev, decodedAnswer]);
                setCurrentIndex(prev => prev + 1);
              }}>
                <p>{he.decode(answer)}</p>
              </div>
            </React.Fragment>
            )
          })
        }
      </div>
    </div>
    </>
    
  )
}
