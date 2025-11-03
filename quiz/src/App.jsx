import { useEffect, useRef, useState } from "react";
import "./App.css";
import ChooseQuestions from "./components/ChooseQuestions";
import StartQuiz from "./components/StartQuiz";
import Quiz from "./components/Quiz";


function App() {

  const [screen, setScreen] = useState("start");
  const [selectedConditions, setSelectedConditions] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [restarButtonPressed, setRestartButtonPressed] = useState(false);
  const fetched = useRef(false);
  

  const fetchQuestionFirstTime = () => {
    if (screen !== "quiz" || !selectedConditions) return;

      if (fetched.current) return;
      fetched.current = true;

      const fetchData = async () => {

        try{
          const res = await fetch(`https://opentdb.com/api.php?amount=${selectedConditions.numberOfQuestions}&category=${selectedConditions.category}&difficulty=${selectedConditions.difficulty}&type=multiple`);
          const data = await res.json();
          if(data.response_code !== 0){
            throw new Error(`OpenTDB error: Response_Code ${data.response_code}`);      
          };
          setQuestions(data.results);
        }
        catch(e){
          console.log(e.message);
        }
        
      };

      fetchData();
  }

  const fetchQuestionAfterFirstTime = () => {
    
    setQuestions([])
    setSelectedConditions(null)
    fetched.current = false
    

    if (screen !== "quiz" || !selectedConditions) return;

    if (fetched.current) return;
    fetched.current = true;

    const fetchData = async () => {

    try{
      const res = await fetch(`https://opentdb.com/api.php?amount=${selectedConditions.numberOfQuestions}&category=${selectedConditions.category}&difficulty=${selectedConditions.difficulty}&type=multiple`);
      const data = await res.json();
      if(data.response_code !== 0){
        throw new Error(`OpenTDB error: Response_Code ${data.response_code}`);      
      };
      setQuestions(data.results);
      }
      catch(e){
        console.log(e.message);
      }
        
    };

    fetchData();
  }
  
  useEffect(() => {

    if(restarButtonPressed){
      fetchQuestionAfterFirstTime();
    }
    else{
      fetchQuestionFirstTime();
    }
  
  }, 
  [screen, selectedConditions]);
  


  if (screen === "start") {
    return (<StartQuiz setScreen={setScreen} />);
  }

  if (screen === "choose"){
    return (<ChooseQuestions setSelectedConditions={setSelectedConditions} setScreen={setScreen}/>);
  }
  
 
  return (<Quiz questions={questions} setScreen={setScreen} setRestartButtonPressed={setRestartButtonPressed} />);
  
}

export default App;
