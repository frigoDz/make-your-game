const paddle = document.getElementById("paddle")
const container = document.getElementById("game-container")
const ball = document.getElementById("ball")
const bricksContainer = document.getElementById("bricks")
const containerWidth = container.clientWidth
const rows = 2
const cols = 3
const brickPadding = 4
const brickTop = 40
const brickHeight = 27
const totalPaddingWidth = brickPadding * (cols + 1)
const brickWidth = (containerWidth - totalPaddingWidth) / cols
let bricks = []

let score = 0
let lives = 3
let scoreElement = document.querySelector(".score")
let lifeElement = document.querySelector(".lives")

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


let initialBallX = ballX
let initialBallY = ballY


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
      score += 10
      scoreElement.textContent = score
      directionY *= -1
      break
    }
  }
}

function resetGame() {
  // 1. Clear out the old visual bricks from HTML and empty the tracking array
  bricksContainer.innerHTML = ""
  bricks = []

  // 2. Re-run your teammate's loop to build a fresh wall of bricks
  createBricks()

  // 3. Reset the core game state variables
  lives = 3
  score = 0
  lifeElement.textContent = lives
  scoreElement.textContent = score
  Space = false
  Left = false
  Right = false
  directionX = 1
  directionY = 1

  // 4. Reset positions back to dead-center
  x = (containerWidth - paddleWidth) / 2
  ballX = initialBallX
  ballY = initialBallY

  // 5. Update UI styles to initial look
  paddle.style.left = `${x}px`
  ball.style.left = `${ballX}px`
  ball.style.bottom = `${ballY}px`
  paddle.style.backgroundColor = "black"

  // 6. Reset the clock and restart the animation loop safely
  previousTimestamp = 0
  requestAnimationFrame(move)
}

let restartBtns = document.querySelectorAll(".restart")
let continueBtn = document.querySelector(".pause-container .continue")
let pauseContainer = document.querySelector(".pause-container")
let gameoverContianer = document.querySelector(".game-over-container")
let gameLayer = document.querySelector(".game-layer")
let welcomeContianer = document.querySelector(".welcome-container")
let winContianer = document.querySelector(".win-container")
let pauseBtn = document.querySelector(".game-layer .pause")
let startBtn = document.querySelector(".welcome-container .start")
let isPaused = false


startBtn.addEventListener("click", ()=>{
  welcomeContianer.classList.add("hide")
  gameLayer.classList.remove("hide")
})

pauseBtn.addEventListener("click", () => {
  isPaused = !isPaused
  if (isPaused) {
    pauseContainer.classList.remove("hide")
  } else {
    pauseContainer.classList.add("hide")
  }
})

restartBtns.forEach(restartBtn => {
  restartBtn.addEventListener("click", () => {
    isPaused = false
    resetGame()
    pauseContainer.classList.add('hide')
    gameoverContianer.classList.add("hide")
    winContianer.classList.add("hide")
    gameLayer.classList.remove("hide")
  })
});

continueBtn.addEventListener("click", () => {
  isPaused = false
  pauseContainer.classList.add('hide')
  gameLayer.classList.remove("hide")
})


function move(timestamp) {
  if (previousTimestamp === 0) {
    previousTimestamp = timestamp
  }

  let dt = (timestamp - previousTimestamp) / 1000

  if (isPaused) {
    pauseContainer.classList.remove('hide')
    previousTimestamp = timestamp
    requestAnimationFrame(move)
    return
  }

  previousTimestamp = timestamp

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
    if (bricksContainer.querySelectorAll("div").length === 0) {
      winContianer.classList.remove("hide")
      resetGame()
    }
    ball.style.left = `${ballX}px`
    ball.style.bottom = `${ballY}px`
    paddle.style.left = `${x}px`
  }
  previousTimestamp = timestamp
  if (ballY > 0) {
    requestAnimationFrame(move)
  }
  // game over
  else {
    lives-- // Deduct a life
    lifeElement.textContent = lives

    if (lives > 0) {
      Space = false
      directionX = 1
      directionY = 1

      // 2. Reset coordinates back to their starting center positions
      x = (containerWidth - paddleWidth) / 2
      ballX = initialBallX
      ballY = initialBallY

      // 3. Force the visual elements to update on screen immediately
      paddle.style.left = `${x}px`
      ball.style.left = `${ballX}px`
      ball.style.bottom = `${ballY}px`

      // 4. CRITICAL: Restart the loop. 
      // Because Space is false, it will just sit still and wait for input.
      requestAnimationFrame(move)
    } else {
      gameoverContianer.classList.remove("hide")
      isPaused = true
      resetGame()
    }
  }
}
window.requestAnimationFrame(move)
