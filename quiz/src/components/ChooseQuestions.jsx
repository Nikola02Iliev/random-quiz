import React, { useEffect, useRef, useState } from 'react'

export default function ChooseQuestions({setSelectedConditions, setScreen}) {
  
  const [numberOfQuestionsValue, setNumberOfQuestionsValue] = useState(0);
  const [categoryValue, setCategoryValue] = useState("");
  const [difficultyValue, setDifficultyValue] = useState("");
  const [categories, setCategories] = useState([]);
  const fetched = useRef(false);
  const [errorsNumberOfQuestionsValue, setErrorsNumberOfQuestionsValue] = useState("");

  useEffect(() => {
    if(fetched.current) return;
    fetched.current = true;


    const fetchCategories = async () => {
      try{
        const res = await fetch("https://opentdb.com/api_category.php");
        const data = await res.json();
        setCategories(data.trivia_categories);
      }
      catch(e){
        console.log(e.message);
      }
      
    }
   
    fetchCategories();
  },[])



  const handleSubmit = (e) => {
    e.preventDefault();

    if(numberOfQuestionsValue < 0){
      setErrorsNumberOfQuestionsValue("Number Of Questions can't be negative!");
      return;
    }

    if(numberOfQuestionsValue === 0 || numberOfQuestionsValue === null){
      setErrorsNumberOfQuestionsValue("Number Of Questions can't be zero!");
      return;
    }

    if(numberOfQuestionsValue > 50){
      setErrorsNumberOfQuestionsValue("Number Of Questions can't be more than 50!");
      return;
    }

    setErrorsNumberOfQuestionsValue("");


    const result = {
      numberOfQuestions: numberOfQuestionsValue,
      category: categoryValue,
      difficulty: difficultyValue
    };

    setSelectedConditions(result);
    setScreen("quiz");
  }



  return (
    <div className="choice-quiz-container">
      <h1>Make your choice...</h1>
      <form className="choose-questions-form" >
        <fieldset>
          <label htmlFor="number-of-questions">Number Of Questions</label>
          <input id="number-of-questions" type="number" value={numberOfQuestionsValue} onChange={(e) => {
      const value = e.target.value;
      if (value === "") {
        setNumberOfQuestionsValue("");
      } else {
        setNumberOfQuestionsValue(Number(value));
      }
    }} />
          {errorsNumberOfQuestionsValue && <p className="error-message">{errorsNumberOfQuestionsValue}</p>}
        </fieldset>
        <fieldset>
          <label htmlFor="category">Category</label>
          <select id="category" value={categoryValue} onChange={(e)=>setCategoryValue(e.target.value)}>
            <option value="">Any Category</option>
            (
              {
                categories.map((category) => {
                  return <option value={category.id}>{category.name}</option>
                })
              }
            )
          </select>
        </fieldset>
        <fieldset>
          <label htmlFor="difficulty">Difficulty</label>
          <select id="difficulty" value={difficultyValue} onChange={(e)=>setDifficultyValue(e.target.value)}>
            <option value="">Any Difficulty</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </fieldset>
        <button className="submit-button" type="submit" onClick={handleSubmit}>Submit</button>
      </form>
    </div>
  )
}
