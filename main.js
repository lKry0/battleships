let cell = document.querySelector('.grid-cell');
let cellRow = cell.dataset.row;
let cellColumn = cell.dataset.column;
let statsText = document.querySelector('.stats__text')
console.log(cellRow)


function clickProsition(el){
    el.classList.add('active');
   
    if( el.id !== "cell-0" ){
        el.style.backgroundColor = "rgba(255, 37, 30, 0.5)";
        statsText.innerText += " " + el.dataset.row + el.dataset.column + "X, ";
    } else{
        el.style.backgroundColor = "rgba(63, 206, 255, 0.5)";
        statsText.innerText += " " + el.dataset.row + el.dataset.column + ", ";
    }
}
