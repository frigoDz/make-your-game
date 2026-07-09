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
