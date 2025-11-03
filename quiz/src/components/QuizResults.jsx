import { useState } from 'react'
import { useEffect } from 'react';
import he from "he";

export default function QuizResults({questions, passedAnswers, setScreen, setRestartButtonPressed}) {

    const [correctAnswersCounter, setCorrectAnswersCounter] = useState(0);
    const [incorrectAnswersCounter, setIncorrectAnswersCounter] = useState(0);


    useEffect(()=>{
        let correct = 0;
        let incorrect = 0;

        for(let i = 0; i < questions.length; i++){
            if(he.decode(questions[i].correct_answer) === passedAnswers[i]){
                correct++;
            }
            else{
                incorrect++;
            }
        }

        setCorrectAnswersCounter(correct);
        setIncorrectAnswersCounter(incorrect);

    },[])
    
    
    
    return (
    <div className="quiz-results-container">
        <div className="quiz-results-container-header">
            <h2>
                <span>Y</span>
                <span>o</span>
                <span>u</span>
                <span>r</span>
                <span> </span>
                <span>Q</span>
                <span>u</span>
                <span>i</span>
                <span>z</span>
                <span> </span>
                <span>R</span>
                <span>e</span>
                <span>s</span>
                <span>u</span>
                <span>l</span>
                <span>t</span>
            </h2>
        </div>
        <div className="results">
            {questions.map((question, index)=>{
                return (
                    (he.decode(question.correct_answer) === passedAnswers[index]) 
                        ? 
                        (
                            <div className="question">
                                <h5 className="question-text"><span className="question-index">{index + 1}</span>. {he.decode(question.question)}</h5>
                                    <div className="question-choosed-answer-correct">
                                    <p><strong>{passedAnswers[index]}</strong> - <em>CORRECT</em></p>
                                </div>
                            </div>
                        ) 
                        : 
                        (
                            <div className="question">
                                <h5 className="question-text"><span className="question-index">{index + 1}</span>. {he.decode(question.question)}</h5>
                                <div className="question-choosed-answer-incorrect">
                                    <p><strong>{passedAnswers[index]}</strong> - <em>INCORRECT</em></p>
                                    <p><em>CORRECT</em> answer is <strong>{he.decode(question.correct_answer)}</strong></p>
                                </div>
                            </div>
                        )
                    )
            })}
        </div>
        <div className="results-information">
            <div className="number-of-questions">
                <h5>Number Of Questions:</h5>
                <p>{questions.length}</p>
            </div>
            <div className="number-of-correct-answers">
                <h5>Number Of Correct Answers:</h5>
                <p>{correctAnswersCounter}</p>
            </div>
            <div className="number-of-incorrect-answers">
                <h5>Number Of Incorrect Answers:</h5>
                <p>{incorrectAnswersCounter}</p>
            </div>
        </div>
        <div className="buttons">
            <button className="buttons-try-again" onClick={() => {
                setRestartButtonPressed(true);
                setScreen("start");
            }}>Try Again</button>
            {window.platform.os?.family === "Windows" && <button className="buttons-exit" onClick={() => window.close()}>Exit</button>}
            
        </div>
    </div>
    )
}
