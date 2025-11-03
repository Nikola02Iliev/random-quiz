import React from 'react'

export default function StartQuiz({setScreen}) {
  return (
    <div className="start-quiz-container">
        <h1 className='start-heading'>Start Your Quiz!</h1>
        <button className="start-button" onClick={() => setScreen("choose")}><p>Start</p></button>
    </div>
  )
}
