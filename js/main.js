const paddle = document.getElementById("paddle")
const container = document.getElementById("game-container")
const ball = document.getElementById("ball")
const bricksContainer = document.getElementById("bricks")
const containerWidth = container.clientWidth
const rows = 5
const cols = 8
const brickPadding = 4
const brickTop = 40
const brickHeight = 27
const totalPaddingWidth = brickPadding * (cols + 1)
const brickWidth = (containerWidth - totalPaddingWidth) / cols
let bricks = []

function createBricks() {
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const brick = document.createElement("div")
      brick.classList.add("brick")
      const bx = brickPadding + col * (brickWidth + brickPadding)
      const by = brickTop + row * (brickHeight + brickPadding)
      brick.style.left = `${bx}px`
      brick.style.top = `${by}px`
      brick.style.width = `${brickWidth}px`
      brick.style.height = `${brickHeight}px`
      bricksContainer.appendChild(brick)
      bricks.push({ el: brick, x: bx, y: by, width: brickWidth, height: brickHeight, alive: true })
    }
  }
}
createBricks()

const style = window.getComputedStyle(ball)
const paddleTop = (container.clientHeight * 0.05) + paddle.offsetHeight
const ballWidth = ball.offsetWidth
const ballHeight = ball.offsetHeight
let ballX = Number(style.left.slice(0, -2))
let ballY = Number(style.bottom.slice(0, -2))
let directionX = 1
let directionY = 1
const speed = 400
let previousTimestamp = 0
const paddleWidth = paddle.offsetWidth
let Left = false
let Right = false
let Space = false
let x = (containerWidth - paddleWidth) / 2
const maxRight = containerWidth - paddleWidth
paddle.style.transform = "none"
ball.style.transform = "none"
paddle.style.left = `${x}px`

document.addEventListener("keydown", (event) => {
  paddle.style.backgroundColor = "gray"
  switch (event.key) {
    case "ArrowRight":
      Right = true
      break
    case "ArrowLeft":
      Left = true
      break
    case " ":
      Space = true
      break
  }
})

document.addEventListener("keyup", (event) => {
  if (event.key == "ArrowRight") Right = false
  if (event.key == "ArrowLeft") Left = false
  if (!Right && !Left) paddle.style.backgroundColor = "black"
})

function checkBrickCollisions() {
  const ballTopY = container.clientHeight - ballY - ballHeight
  for (const brick of bricks) {
    if (!brick.alive) continue
    const overlapX = ballX + ballWidth >= brick.x && ballX <= brick.x + brick.width
    const overlapY = ballTopY + ballHeight >= brick.y && ballTopY <= brick.y + brick.height
    if (overlapX && overlapY) {
      brick.alive = false
      brick.el.remove()
      directionY *= -1
      break
    }
  }
}

function move(timestamp) {
  if (previousTimestamp === 0) {
    previousTimestamp = timestamp
  }
  let dt = (timestamp - previousTimestamp) / 1000
  if (Space) {
    if (Left || Right) {
      if (Right && !Left) {
        x += speed * dt
      } else if (Left && !Right) {
        x -= speed * dt
      }
    }
    if (x < 0) {
      x = 0
    }
    if (x > maxRight) {
      x = maxRight
    }
    if (ballX >= container.clientWidth - ballWidth) {
      directionX = -1
    }
    if (ballX <= 0) {
      directionX = 1
    }
    if (ballY >= container.clientHeight - ballHeight) {
      directionY = -1
    }
    if (ballY <= paddleTop) {
      if (ballX + ball.offsetWidth >= x && ballX <= x + paddleWidth) {
        directionY = 1
        ballY = paddleTop
      }
    }
    ballX += (speed * dt) * directionX
    ballY += (speed * dt) * directionY
    checkBrickCollisions()
    ball.style.left = `${ballX}px`
    ball.style.bottom = `${ballY}px`
    paddle.style.left = `${x}px`
  }
  previousTimestamp = timestamp
  if (ballY > 0) {
    requestAnimationFrame(move)
  }
}
window.requestAnimationFrame(move)
