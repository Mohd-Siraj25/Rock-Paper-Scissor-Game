let userscore = 0;
let compscore = 0;

let yourchoice = document.querySelectorAll(".choice");
let userpoint = document.querySelector("#yourscore");
let compoint = document.querySelector("#comscore");
let msg = document.querySelector("#msg");

yourchoice.forEach((choice) =>{
    choice.addEventListener("click", () => {
        let idx = choice.getAttribute("id");
        playgame(idx);
        });
});

let compchoice = () => {
    let id = ["rock" , "paper" , "scissor"];
    let responce = Math.floor(Math.random() * 3);
    return id[responce];
}

let winner = (userwin, idx, comp) =>{
    if(userwin){
     msg.innerText = `The computer choose ${comp}.You win +1`;
    msg.style.backgroundColor = "green";
    userscore++;
    userpoint.innerText = userscore;
}else{
    msg.innerText = `The computer choose ${comp}.Computer win +1`;;
        msg.style.backgroundColor = "red";
        compscore++;
        compoint.innerText = compscore;
}}




let playgame = (idx) => {
   
    let comp = compchoice();
        

    if(idx === comp){
       drawgame();
    }else{
        userwin = true;
        if(idx === "rock"){
            userwin = comp === "paper" ? false : true;
        }else if (idx === "paper"){
            userwin = comp === "scissor" ? false : true;
        }else{
            userwin = comp === "rock" ? false : true;
        }
        winner(userwin, idx, comp);
    };
}

let drawgame = () => {
            msg.innerText = "Both select same.It's a draw";
            msg.style.backgroundColor = "black";
        }
    
