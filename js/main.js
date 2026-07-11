// 1. Group your layers into an object for easy access
const layers = {
  welcome: document.querySelector(".welcome-layer"),
  pause: document.querySelector(".pause-layer"),
  game: document.querySelector(".game-layer"),
  gameover: document.querySelector(".gameover-layer")
};

// 2. The Golden Function: Hides all layers, shows the active one
function changeState(activeLayerName) {
  Object.keys(layers).forEach(key => {
    if (key === activeLayerName) {
      layers[key].classList.remove("hidden");
    } else {
      layers[key].classList.add("hidden");
    }
  });
}

// 3. Clean, one-liner event listeners
document.querySelector(".start").addEventListener("click", () => changeState("game"));
document.querySelector("button.pause").addEventListener("click", () => changeState("pause"));
document.querySelector("button.continue").addEventListener("click", () => changeState("game"));

// For multiple replay buttons
document.querySelectorAll("button.replay").forEach(btn => {
  btn.addEventListener("click", () => changeState("welcome"));
});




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
