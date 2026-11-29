

const themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  if (document.body.classList.contains('dark-mode')) {
    themeToggleBtn.textContent = '☀️ ライトモード';
  } else {
    themeToggleBtn.textContent = '🌙 ダークモード';
  }
});

const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const statusText = document.getElementById('game-status');
const restartBtn = document.getElementById('restart-btn');

let player;
let enemy;
let foods;
let mouseX = 180;
let mouseY = 180;
let isGameEnd = false;

function drawCircle(x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

function initGame() {
  player = { x: 180, y: 180, r: 15 };
  enemy = { x: 50, y: 50, r: 28, vx: 2, vy: 1.5 };
  foods = [];
  isGameEnd = false;
  statusText.textContent = 'サイズ50でクリア！（現在のサイズ: 15）';

  for (let i = 0; i < 15; i++) {
    foods.push({
      x: Math.random() * 320 + 20,
      y: Math.random() * 320 + 20,
      r: 5
    });
  }
}

canvas.addEventListener('mousemove', (event) => {
  const rect = canvas.getBoundingClientRect();
  mouseX = event.clientX - rect.left;
  mouseY = event.clientY - rect.top;
});

restartBtn.addEventListener('click', initGame);

function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (!isGameEnd) {
    player.x += (mouseX - player.x) * 0.08;
    player.y += (mouseY - player.y) * 0.08;

    enemy.x += enemy.vx;
    enemy.y += enemy.vy;
    if (enemy.x < enemy.r || enemy.x > canvas.width - enemy.r) {
      enemy.vx = -enemy.vx;
    }
    if (enemy.y < enemy.r || enemy.y > canvas.height - enemy.r) {
      enemy.vy = -enemy.vy;
    }
  }

  for (let i = 0; i < foods.length; i++) {
    drawCircle(foods[i].x, foods[i].y, foods[i].r, '#66bb6a');
  }
  drawCircle(enemy.x, enemy.y, enemy.r, '#ef5350');
  drawCircle(player.x, player.y, player.r, '#00a0a0');

  if (isGameEnd) return;

  for (let i = 0; i < foods.length; i++) {
    const f = foods[i];
    const dist = Math.hypot(player.x - f.x, player.y - f.y);

    if (dist < player.r + f.r) {
      player.r += 1;
      f.x = Math.random() * 320 + 20;
      f.y = Math.random() * 320 + 20;
      statusText.textContent = 'サイズ50でクリア！（現在のサイズ: ' + player.r + '）';
    }
  }

  if (player.r >= 50) {
    statusText.textContent = '🎉 クリア！立派な細胞に進化しました！';
    isGameEnd = true;
  }

  const enemyDist = Math.hypot(player.x - enemy.x, player.y - enemy.y);
  if (enemyDist < player.r + enemy.r) {
    if (player.r > enemy.r) {
      player.r += 15;
      statusText.textContent = '🎉 ウイルスを吸収してクリア！！';
      isGameEnd = true;
    } else {
      statusText.textContent = '💀 ゲームオーバー…ウイルスに食べられました';
      isGameEnd = true;
    }
  }
}

initGame();
setInterval(gameLoop, 1000 / 60);


