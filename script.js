let boxes=document.querySelectorAll(".box")
let resetBtn=document.querySelector(".reset")
let smsBtn=document.querySelector(".sms-container")
let smsGbtn=document.querySelector("#sms")
let newgameBtn=document.querySelector(".newbtn")

let turnO = true; //playerX,playerX

let winPatttern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

let resetGame=()=>{
    turnO=true;
    enableBoxes();
    smsBtn.classList.add("hide");
}

boxes.forEach((box)=>{
box.addEventListener("click",()=>{
 if(turnO){
    box.innerHTML="X";
   turnO =false;
   }
   else{
    box.innerHTML="O";
    turnO=true;
   }
   box.disabled=true;

   checkwinner()
});
});

let disableaboxes=()=>{
   for(let box of boxes){
    box.disabled=true;
   }
}

let enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}

let showWinner =(winner)=>{
    smsGbtn.innerText=`congratulations Saali Sanjana,Winner is ${winner}`;
    smsBtn.classList.remove("hide");
}

let checkwinner = () =>{
    for(let pattern of winPatttern){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
             if(pos1Val === pos2Val && pos2Val=== pos3Val){
                showWinner(pos1Val)
             }
          
    }
}
};

newgameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);