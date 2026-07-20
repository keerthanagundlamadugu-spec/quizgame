const quiz = [
{
question:"What is the capital of India?",
answers:["Delhi","Mumbai","Chennai","Hyderabad"],
correct:0
},
{
question:"Which language is used for web pages?",
answers:["Java","Python","HTML","C"],
correct:2
},
{
question:"2 + 5 = ?",
answers:["5","6","7","8"],
correct:2
},
{
question:"Which planet is called the Red Planet?",
answers:["Earth","Mars","Venus","Jupiter"],
correct:1
}
];

let currentQuestion = 0;
let score = 0;

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const result = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");
const scoreText = document.getElementById("score");

function loadQuestion(){

result.innerHTML="";

question.innerHTML=quiz[currentQuestion].question;

answers.innerHTML="";

quiz[currentQuestion].answers.forEach((answer,index)=>{

const button=document.createElement("button");

button.innerHTML=answer;

button.onclick=function(){

if(index===quiz[currentQuestion].correct){
result.innerHTML="Correct!";
score++;
}
else{
result.innerHTML="Wrong!";
}

Array.from(answers.children).forEach(btn=>btn.disabled=true);

};

answers.appendChild(button);

});

}

nextBtn.onclick=function(){

currentQuestion++;

if(currentQuestion<quiz.length){
loadQuestion();
}
else{
question.innerHTML="Quiz Finished!";
answers.innerHTML="";
result.innerHTML="";
scoreText.innerHTML="Your Score: "+score+" / "+quiz.length;
nextBtn.style.display="none";
}

};

loadQuestion();