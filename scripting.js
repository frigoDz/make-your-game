// game dom element
const container = document.getElementById("stage")
const paddle = document.getElementById("paddle")
const ball = document.getElementById("ball")
const bricksContainer = document.getElementById("bricks")
const overlay = document.getElementById("overlay")
const ovTitle = document.getElementById("ovTitle")
//heads up display element
const scoreEl = document.getElementById("score")
const timeEl = document.getElementById("time")
const livesEl = document.getElementById("lives")
const fpsEl = document.getElementById("fps")
// game erea dimension
const containerWidth = container.clientWidth
const containerHeight = container.clientHeight
//brick layout config
const rows = 5
const cols = 8
const brickPadding = 4
const brickTop = 40
const brickHeight = 27
const totalPaddingWidth = brickPadding * (cols + 1)
const brickWidth = (containerWidth - totalPaddingWidth) / cols
let bricks = []
//creat the bricks and store info about every single brick
function createBricks() {
  bricksContainer.innerHTML = ""
  bricks = []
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
const ballWidth = ball.offsetWidth
const ballHeight = ball.offsetHeight
const paddleWidth = paddle.offsetWidth
const paddleBottomGap = 40 
const paddleTop = paddleBottomGap + paddle.offsetHeight 
const maxRight = containerWidth - paddleWidth
const speed = 350
let x, ballX, ballY, directionX, directionY
let score = 0, lives = 3, elapsed = 120
let paused = false, over = false, launched = false
let Left = false
let Right = false
function resetBall() {
  ballX = x + paddleWidth / 2 - ballWidth / 2
  ballY = paddleTop
  directionX = 1
  directionY = 1
  launched = false
}
function reset() {
  x = (containerWidth - paddleWidth) / 2
  score = 0
  lives = 3
  elapsed = 120
  paused = false
  over = false
  createBricks()
  resetBall()
  overlay.classList.add("hidden")
  document.getElementById("btnContinue").style.display = ""
  updateHud()
}
function updateHud() {
  scoreEl.textContent = score
  timeEl.textContent = Math.floor(elapsed)
  livesEl.textContent = lives
}
function togglePause(force) {
  if (over) return
  paused = force !== undefined ? force : !paused
  ovTitle.textContent = "PAUSED"
  overlay.classList.toggle("hidden", !paused)
}
function winGame() {
  over = true
  paused = true
  ovTitle.textContent = "YOU WIN — SCORE " + score
  overlay.classList.remove("hidden")
  document.getElementById("btnContinue").style.display = "none"
}
function endGame() {
  over = true
  paused = true
  ovTitle.textContent = "GAME OVER — SCORE " + score
  overlay.classList.remove("hidden")
  document.getElementById("btnContinue").style.display = "none"
}
document.addEventListener("keydown", (event) => {
  if (["ArrowLeft", "ArrowRight", " ", "p"].includes(event.key)) event.preventDefault()
  if (event.key === "p") { togglePause(); return }
  if (event.key === "ArrowRight") Right = true
  if (event.key === "ArrowLeft") Left = true
  if (event.key === " ") launched = true
})
document.addEventListener("keyup", (event) => {
  if (event.key === "ArrowRight") Right = false
  if (event.key === "ArrowLeft") Left = false
})
document.getElementById("btnContinue").onclick = () => togglePause(false)
document.getElementById("btnRestart").onclick = () => reset()

function checkBrickCollisions() {
  const ballTopY = containerHeight - ballY - ballHeight
  for (const brick of bricks) {
    if (!brick.alive) continue
    const overlapX = ballX + ballWidth >= brick.x && ballX <= brick.x + brick.width
    const overlapY = ballTopY + ballHeight >= brick.y && ballTopY <= brick.y + brick.height
    if (overlapX && overlapY) {
      brick.alive = false
      brick.el.remove()
      directionY *= -1
      score += 10
      break
    }
  }
  if (bricks.every(b => !b.alive)) {
    lives = 3
    updateHud()
    winGame()
  }
}
reset() 
let previousTimestamp = 0
let fpsFrames = 0, fpsTimer = 0

function move(timestamp) {
  requestAnimationFrame(move)
  if (previousTimestamp === 0) { previousTimestamp = timestamp; return }
  let dt = (timestamp - previousTimestamp) / 1000
  if (dt > 0.25) dt = 0.25 
  previousTimestamp = timestamp
  fpsFrames++
  fpsTimer += dt
  if (fpsTimer >= 0.5) {
    fpsEl.textContent = Math.round(fpsFrames / fpsTimer) + " fps"
    fpsFrames = 0
    fpsTimer = 0
  }
  if (paused || over) return
  if (launched) {
    elapsed -= dt
  }
  if (elapsed <= 0) {
    elapsed = 0
    endGame()
    return
  }
  if (Right && !Left) x += speed * dt
  else if (Left && !Right) x -= speed * dt
  if (x < 0) x = 0
  if (x > maxRight) x = maxRight

  if (!launched) {
    ballX = x + paddleWidth / 2 - ballWidth / 2
  } else {
    const prevBallX = ballX
    const prevBallY = ballY 

    if (ballX >= containerWidth - ballWidth) directionX = -1
    if (ballX <= 0) directionX = 1
    if (ballY >= containerHeight - brickTop - ballHeight) {
      directionY = -1
      ballY = containerHeight - brickTop - ballHeight
    }
    ballX += speed * dt * directionX
    ballY += speed * dt * directionY
    if (directionY < 0 && prevBallY > paddleTop && ballY <= paddleTop) {
      const sweepLeft = Math.min(prevBallX, ballX)
      const sweepRight = Math.max(prevBallX, ballX) + ballWidth
      if (sweepRight >= x && sweepLeft <= x + paddleWidth) {
        const hitPos = (ballX - x) / paddleWidth - 0.5
        directionX = hitPos * 2
        directionY = 1
        ballY = paddleTop
      }
    }
    checkBrickCollisions()

    if (ballY < 0) {
      lives--
      updateHud()
      if (lives <= 0) { endGame(); return }
      resetBall()
    }
  }
  paddle.style.transform = `translateX(${x}px)`
  ball.style.transform = `translate(${ballX}px, ${-ballY}px)`
  updateHud()
}

requestAnimationFrame(move)
