let card=document.querySelector(".container")
let start=document.querySelector(".start")
let qstn=document.querySelector(".container h2")
let currentQstnIdx=0;
let score=0;
let questions=[]


async function loadQuestions() {
    try {
        const response = await fetch("questions.json");  // relative path
        questions = await response.json();
        start.addEventListener("click", startQuiz); // attach listener after loading
    } catch (err) {
        console.log("Error loading questions:", err);
    }
}
loadQuestions();



function startQuiz()
{
    score=0;
    currentQstnIdx=0;
    showQuestion();
}
function showQuestion()
{
    let q=questions[currentQstnIdx];

    card.innerHTML=`
    <h2>${q.question}</h2>`;

    const optionContainer=document.createElement("div")
    
    optionContainer.className="option-container";

    q.options.forEach((opt,index)=>{
        const btn=document.createElement("button")
        btn.className="option";
        btn.innerText=opt;
        btn.onclick=()=>checkAnswer(index,score);
        optionContainer.appendChild(btn);
    })

    card.appendChild(optionContainer);


    const nextBtn=document.createElement("button");
    nextBtn.className="next-btn";
    nextBtn.innerText="Next";
    nextBtn.disabled=true;
    nextBtn.onclick=()=>NextQuestion();
   
    card.appendChild(nextBtn);
}

function checkAnswer(selected)
{
    let q=questions[currentQstnIdx];
    let options=document.querySelectorAll(".option")
    let nextBtn=document.querySelector(".next-btn")
    if(selected==q.answer)
    {
        score++;
        options[selected].style.backgroundColor="green";
    
    }
    else
        options[selected].style.backgroundColor="red";
        options[q.answer].style.backgroundColor="green";

    options.forEach((btn)=>btn.disabled=true)
    nextBtn.disabled=false;

}

function NextQuestion()
{
    currentQstnIdx++;
    if(currentQstnIdx<questions.length)
    {
        showQuestion();
    }
    else
        showResult();

}

function showResult()
{
    card.innerHTML=`
    <h2>Quiz Finished</h2>
    <p>Your score:${score}/${questions.length}</p>
    <button class="start" >Restart Quiz</button>
    `
    if(score === questions.length) {
        // Full score → confetti
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 }
        });
    }
    const restart=document.querySelector(".start")
    restart.addEventListener("click",startQuiz)

}
