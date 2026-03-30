let boxes = document.querySelectorAll('.box');
let resetBtn = document.querySelector('#reset-btn')
let turn0 = true;//player0,playerX
let newgame = document.querySelector('#new-btn');
let msgcontainer = document.querySelector('.msg_container');
let msg = document.querySelector('#msg')

const winningPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,6],
    [2,5,8],
    [3,4,5],
    [6,7,8],
];

const resetGame = () =>{
    turn0 = true;
    
    enableBoxes();
    msgcontainer.classList.add('hide');
}


const enableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = '';
    }
}

resetBtn.addEventListener('click',resetGame)
newgame.addEventListener('click',resetGame)

boxes.forEach((box) =>{
    box.addEventListener('click',() =>{
        if(turn0){
            box.innerText = '0';
            turn0 = false;
        }
        else{
            box.innerText = 'X';
            turn0 = true;
        }
        box.disabled = true;
        
        winnerchecker();
})

})

const disableBoxes = ()=>{
    for(let box of boxes){
        box.disabled = true;
    }
}
const showwinner = (winner) =>{
    msg.innerText =`Congratulation, Winner is ${winner}`;
    msgcontainer.classList.remove('hide');
    disableBoxes();

}

const winnerchecker=()=>{
    for(let pattern of winningPatterns ){
        
            let pos1=boxes[pattern[0]].innerText;
            let pos2=boxes[pattern[1]].innerText;
            let pos3=boxes[pattern[2]].innerText;

            if(pos1!='' && pos2!="" && pos3!=""){
                if(pos1==pos2 && pos2 ==pos3){
                    console.log('winner is',pos1);
                    showwinner(pos1);
                }
            }
        
        
    }
}

