let welcomeLayer = document.querySelector(".welcome-layer")
let pauseLayer = document.querySelector(".pause-layer")
let gameLayer = document.querySelector(".game-layer")


// let layers = [welcomeLayer, pauseLayer, gameLayer]
let startGameButton = document.querySelector(".start")
startGameButton.addEventListener("click", ()=>{
  welcomeLayer.classList.add("hidden")
  pauseLayer.classList.add("hidden")
  gameLayer.classList.remove("hidden")
})

let pauseGameButton = document.querySelector("button.pause")
pauseGameButton.addEventListener("click", ()=>{
  welcomeLayer.classList.add("hidden")
  pauseLayer.classList.remove("hidden")
  gameLayer.classList.add("hidden")
})


let continueGameButton = document.querySelector("button.continue")
continueGameButton.addEventListener("click", ()=>{
  welcomeLayer.classList.add("hidden")
  pauseLayer.classList.add("hidden")
  gameLayer.classList.remove("hidden")
})



let replayGameButton = document.querySelector("button.replay")
replayGameButton.addEventListener("click", ()=>{
  welcomeLayer.classList.remove("hidden")
  pauseLayer.classList.add("hidden")
  gameLayer.classList.add("hidden")
})





function createBricks(rows = 5, cols = 10) {
  const bricksContainer = document.querySelector('.bricks-container');
  bricksContainer.innerHTML = ''; // clear if regenerating (e.g. on replay)

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const brick = document.createElement('div');
      brick.classList.add('brick', `row-${row + 1}`);
      brick.dataset.row = row;
      brick.dataset.col = col;
      bricksContainer.appendChild(brick);
    }
  }
}

createBricks();

// const paddle = document.getElementById("paddle")
// const container = document.getElementById("game-container")
// const speed = 600
// let previousTimestamp = 0
// const containerWidth = container.clientWidth
// const paddleWidth = paddle.offsetWidth
// let Left = false
// let Right = false
// let x = (containerWidth - paddleWidth) / 2
// const maxRight = containerWidth - paddleWidth
// paddle.style.transform = "none"
// paddle.style.left = `${x}px`
// document.addEventListener("keydown", (event) => {
//     paddle.style.backgroundColor = "gray"

//     switch (event.key) {
//         case "ArrowRight":
//             Right = true
//             break
//         case "ArrowLeft":
//             Left = true
//             break
//     }
// })
// document.addEventListener("keyup", (event) => {
//   if (event.key == "ArrowRight") Right = false
//   if (event.key == "ArrowLeft") Left = false
//   if (!Right && !Left) paddle.style.backgroundColor = "black"
// })
// function move(timestamp) {
//   if (previousTimestamp === 0) {
//     previousTimestamp = timestamp
//   }
//   let dt = (timestamp - previousTimestamp) / 1000
//   if(Left || Right) {
//     if(Right && !Left) {
//       x += speed * dt
//     } else if(Left && !Right) {
//       x -= speed * dt
//     }  
//   } 
//   if (x < 0) {
//       x = 0
//   }
//   if (x > maxRight) {
//       x = maxRight
//   }
//   paddle.style.left = `${x}px`
//   previousTimestamp = timestamp
//   requestAnimationFrame(move)
// }
// window.requestAnimationFrame(move)
