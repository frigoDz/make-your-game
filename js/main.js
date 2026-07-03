const paddle = document.getElementById("paddle")
const container = document.getElementById("game-container")
const movement = 10
const containerWidth = container.clientWidth
const paddleWidth = paddle.offsetWidth
let x = (containerWidth - paddleWidth) / 2
const maxRight = containerWidth - paddleWidth
paddle.style.transform = "none"
paddle.style.left = `${x}px`
document.addEventListener("keydown", (event) => {
    paddle.style.backgroundColor = "gray"

    switch (event.key) {
        case "ArrowRight":
            x += movement
            break
        case "ArrowLeft":
            x -= movement
            break
    }
    if (x < 0) {
        x = 0
    }
    if (x > maxRight) {
        x = maxRight
    }
    paddle.style.left = `${x}px`
})
document.addEventListener("keyup", () => {
    paddle.style.backgroundColor = "black";
})