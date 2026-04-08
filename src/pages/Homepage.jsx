import React, { use, useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom';
import { CircleUserRound, Heading3 } from 'lucide-react';
import axios from 'axios';
import Hamburger from 'hamburger-react'
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Points from './Scoreboard';
"use client"
import { Brain, Timer, Trophy, RotateCcw } from "lucide-react";


const Homepage = () => {

    const navigate =  useNavigate();
  const {userlogin,logout} = useAuth();
  const [open, setopen] = useState(false);
  const [userquestion, setquestion] = useState([])
  const [currentidx, setcurrentidx] = useState(0)
  const [shuffle, setshuffle] = useState([]);
  const [selected, setselected] = useState(null);
  const [iscorrect, setiscorrect] = useState(null);
  const [timer, settimer] = useState(30);
const [status, setstatus] = useState("");
const [finished, setfinished] = useState(false);
const [result, setresult] = useState([]);
const [answers, setanswers] = useState([]);
const [score, setscore] = useState(0);
const [openhamburger, setopenhamburger] = useState(false)
const [startTime, setStartTime] = useState(null);
// Fetching questions from API trululu
  const questions = async() =>{
    const data = await axios.get("https://opentdb.com/api.php?amount=5&category=9&difficulty=easy&type=multiple")
    console.log(data.data.results);
    setquestion(data.data.results)
    console.log("clicked")
  }

  // If timer reaches zero, mark quiz as finished afffff
  useEffect(()=>{
if(timer===0 || timer === null ){
    setfinished(true);
    
  }
},[timer])

// run once when finished changes to true or false 
useEffect(() => {
  console.log("flag changed:", finished);
}, [finished]);


// run timer if there are questions and quiz is not finished
   useEffect(()=>{
  if(userquestion?.length && !finished){
settimer(30);
setStartTime(new Date()); //Track of Real time in milliseconds

 
// set interval to decrease timer every second
const interval  = setInterval(() => {
  
 settimer(prevtime=>{
  if(prevtime===0 || prevtime === null){
    setfinished(true);
     
     
    return prevtime;
    
  }
  return prevtime -1;
 })
 

}, 1000);


return () => {
  clearInterval(interval);
}


  }
  
 },[userquestion,finished])
      

//  return if no questions
useEffect(()=>{
if(!userquestion?.length) return;

// store questions and options in an array and shuffle them

  const allquestions = userquestion[currentidx];
const mixed = [
  allquestions.correct_answer,
  ...(allquestions.incorrect_answers || [])
];




// the shuffled array is created by mapping each element to an object 
// with a random sort key, sorting the array based on the sort key, 
// and then mapping back to the original values. This ensures that 
// the options are displayed in a random order each time idk how , I took Ai help for this logic(gotta improve ).
const shuffle = mixed
.map(v => ({ v, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ v }) => v);

    setshuffle(shuffle)

},[currentidx, userquestion])

// handle option click function
const handleoptclick = (opt, idx)=>{
  
  // return if nothing is selected 
  if(selected!==null) return;
  // return if timer is 0
   if( timer===0 || timer === null){
   return;
  }

  setselected(idx)
  // correct answer is stored in correct variable
  const correct = userquestion[currentidx]?.correct_answer
  // answer is correct if user choose option which is same as correct answer
  const answeriscorrect = opt===correct;
  setiscorrect(opt===correct);
  console.log(idx,opt);


 

 
 setscore(prev=>{
  if(answeriscorrect){
    return prev+1;
  }
  return prev;
 })



//  useEffect(()=>{
//   console.log(score)
//  },[score])
  

  setanswers(prev=>{
    const newanswers = [...prev];
    newanswers[currentidx] = opt;
    return newanswers;
  })

   const scores = (timeTaken) => {

  //To Start with an empty array to prevent crash 
  const prevscore = JSON.parse(localStorage.getItem("scores")) || [];

  const newentry = {
    score,
    total: userquestion.length,
    timeTaken: timeTaken
  };

  localStorage.setItem("scores", JSON.stringify([...prevscore, newentry]));

 }




  setcurrentidx(prev => {
    if (prev +1 >= userquestion.length) {
      setfinished(true);

     let endTime = new Date();
      let diff = endTime - startTime;
    let timeTaken = Math.floor(diff / 1000);
      settimer(null);
      scores(timeTaken);
      
      return prev;
    }
    return prev + 1;
  });

 
  
}


useEffect(()=>{

setselected(null);
 
  
  setiscorrect(null);
},[currentidx]);
 
useEffect(()=>{
  console.log("Selected:",selected,"CurrentIdx:",currentidx, "Timer: ", timer, "Userquestion: ",userquestion, "Finished:" ,finished, "Answers:", answers, "IsCorrect:", iscorrect, "Score :", score)
},[finished,selected,currentidx,timer,userquestion,answers,iscorrect,score])



const restartopt =()=>{
  setcurrentidx(0);
  setfinished(false);
  setanswers([]);
  setscore(null);
}


 const handlelogout=()=>{
  logout();
  navigate("/");
 }

 


  return (
<div className="relative text-white flex flex-col overflow-x-hidden w-full bg-linear-to-br from-[#020617] via-[#0f172a] to-black">

  {/* BACKGROUND GLOW */}
  <div className="fixed inset-0 z-0 pointer-events-none">
    <div className="absolute w-[600px] h-[600px] bg-blue-500/20 blur-[160px] top-[-200px] left-[-200px]" />
    <div className="absolute w-[500px] h-[500px] bg-purple-500/20 blur-[140px] bottom-[-150px] right-[-150px]" />
    <div className="absolute w-[300px] h-[300px] bg-cyan-500/10 blur-[100px] top-[40%] left-[40%]" />
  </div>

  <Navbar handlelogout={handlelogout} />

  {/* HERO */}
  <div className="relative z-10 text-center mt-24 px-4">
    <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-sm text-blue-300 mb-6 backdrop-blur-md">
      <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
      Live Quiz Platform
    </div>
    <h1 className="text-4xl md:text-6xl font-bold flex justify-center items-center gap-3 mb-4">
      <Brain className="text-blue-400"/> Quiz Arena
    </h1>
    <p className="text-gray-400 mt-3 max-w-xl mx-auto text-lg">
      Sharpen your mind with fast-paced quizzes and track your performance.
    </p>
  </div>

  {/* FEATURE CARDS */}
  <div className="relative z-10 mt-16 px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto w-full">
    <div className="bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col gap-3 hover:border-blue-500/40 transition">
      <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
        <Timer className="text-blue-400" size={20}/>
      </div>
      <h3 className="font-semibold text-white">Timed Challenges</h3>
      <p className="text-gray-400 text-sm">Race against the clock with 30 second rounds that keep your brain sharp.</p>
    </div>

    <div className="bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col gap-3 hover:border-purple-500/40 transition">
      <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
        <Trophy className="text-purple-400" size={20}/>
      </div>
      <h3 className="font-semibold text-white">Track Your Score</h3>
      <p className="text-gray-400 text-sm">Monitor your best scores, averages and improvement over time.</p>
    </div>

    <div className="bg-white/[0.04] backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col gap-3 hover:border-cyan-500/40 transition">
      <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
        <Brain className="text-cyan-400" size={20}/>
      </div>
      <h3 className="font-semibold text-white">Random Questions</h3>
      <p className="text-gray-400 text-sm">New questions every session from a massive pool of trivia topics.</p>
    </div>
  </div>

  {/* QUIZ CARD */}
  <div className="relative z-20 mt-12 mb-16 mx-auto w-[90vw] md:w-[70vw]
    bg-white/[0.04] backdrop-blur-2xl 
    border border-white/10 
    rounded-3xl p-6 md:p-10 
    shadow-[0_30px_100px_rgba(0,0,0,0.8)]">

    {userquestion.length > 0 && (
      <div className="absolute top-4 right-4 flex items-center gap-2 bg-white/10 px-3 py-1 rounded-full text-sm border border-white/10">
        <Timer size={16}/> {timer}s
      </div>
    )}

    <div className="max-w-2xl mx-auto">
      {!userquestion.length && (
        <div className="text-center py-16">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-white/10 flex items-center justify-center mx-auto mb-6">
            <Brain className="text-blue-400" size={32}/>
          </div>
          <h2 className="text-2xl font-semibold mb-4">Ready to Begin?</h2>
          <p className="text-gray-400 mb-8">Test your knowledge under time pressure.</p>

          <button
            onClick={()=>{ questions(); }}
            className=" cursor-pointer flex items-center gap-2 mx-auto px-8 py-3 
            bg-gradient-to-r from-blue-500 to-purple-600 
            rounded-xl font-semibold 
            hover:scale-105 transition 
            shadow-[0_0_40px_rgba(59,130,246,0.4)]"
          >
            🚀 Start Quiz
          </button>

          <div className="flex justify-center gap-8 mt-12 text-sm text-gray-400">
            <div className="flex flex-col items-center gap-1">
              <span className="text-white font-bold text-xl">5</span>
              <span>Questions</span>
            </div>
            <div className="w-px bg-white/10"></div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-white font-bold text-xl">30s</span>
              <span>Per Round</span>
            </div>
            <div className="w-px bg-white/10"></div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-white font-bold text-xl">∞</span>
              <span>Replays</span>
            </div>
          </div>
        </div>
      )}

      {userquestion.length > 0 && (
        <>
          <h2 className="text-xl md:text-2xl font-semibold leading-relaxed">
            {currentidx+1}. {userquestion[currentidx]?.question}
          </h2>

          <ul className="mt-8 flex flex-col gap-4">
            {shuffle.map((opt, idx)=>(
              <li
                key={idx}
                onClick={()=> handleoptclick(opt, idx)}
                className={`
                  p-4 rounded-xl 
                  bg-white/5 border border-white/10
                  cursor-pointer transition-all duration-300
                  hover:scale-[1.02]
                  hover:bg-gradient-to-r from-blue-500 to-purple-600
                  hover:border-transparent
                  hover:text-white
                  ${timer === 0 ? "opacity-40 cursor-not-allowed" : ""}
                `}
              >
                {idx+1}. {opt}
              </li>
            ))}
          </ul>

          {finished && timer === null && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-xl rounded-3xl">
              <div className="relative w-[90%] md:w-[50%] 
                rounded-3xl p-6 md:p-8 
                bg-white/[0.06] backdrop-blur-2xl 
                border border-white/10 
                shadow-[0_40px_120px_rgba(0,0,0,0.9)] 
                text-center">

                <div className="flex justify-center mb-3">
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-3 rounded-full">
                    <Trophy className="text-black" size={24}/>
                  </div>
                </div>

                <h2 className="text-2xl font-bold">
                  {userquestion.length?score:0}/{userquestion.length}
                </h2>
                <p className="text-gray-400">Final Score</p>

                <div className="flex justify-center gap-6 mt-4 text-sm text-gray-300">
                  <p>Attempted: {answers.length}</p>
                  <p>Accuracy: {Math.round((score / userquestion.length) * 100)}%</p>
                </div>

                <div className="h-[1px] bg-white/10 my-4"></div>
                <h3 className="text-green-400 font-semibold">{result}</h3>

                <div className="mt-4 max-h-[150px] overflow-y-auto text-sm">
                  {answers.map((ans, idx)=>(
                    <div key={idx} className={`p-2 mb-2 rounded-lg
                      ${answers[idx]===userquestion[idx].correct_answer
                        ? "bg-green-500/20 border border-green-500/30"
                        : "bg-red-500/20 border border-red-500/30"}`}>
                      {idx+1}. {ans}
                    </div>
                  ))}
                </div>

                <button
                  onClick={()=> restartopt()}
                  className="cursor-pointer mt-5 flex items-center gap-2 mx-auto px-6 py-2 
                  bg-gradient-to-r from-green-400 to-emerald-500 
                  rounded-xl text-black font-semibold 
                  hover:scale-105 transition">
                  <RotateCcw size={16}/> Restart
                </button>
                <button
                  onClick={() => navigate("/scoreboard")}
                  className="cursor-pointer mt-2 flex items-center gap-2 mx-auto px-6 py-2 
                  bg-gradient-to-r from-blue-500 to-purple-600 
                  rounded-xl text-white font-semibold 
                  hover:scale-105 transition">
                  <Trophy size={16}/> Scoreboard
                </button>
              </div>
            </div>
          )}

          <div className="text-center mt-6">
            {finished && <h2 className="text-green-400">Finished</h2>}
          </div>
        </>
      )}
    </div>
  </div>

  <Footer/>
</div>
     
 
  )
}

export default Homepage