let boy, container;
let positions = [];
let fruitsMap = new Map();
let startPos = 0;
let maxSteps = 0;
let totalFruits = 0;
let animating = false;

function startGame() {
  if (animating) return; // prevent restart mid animation
  totalFruits = 0;
  document.getElementById("status").textContent = `Total fruits collected: ${totalFruits}`;

  const fruitsInput = document.getElementById("fruitsInput").value;
  startPos = parseInt(document.getElementById("startPosInput").value);
  maxSteps = parseInt(document.getElementById("kInput").value);

  let fruits;
  try {
    fruits = JSON.parse(fruitsInput);
  } catch (e) {
    alert("Invalid fruits array format! Use format like [[2,8],[6,3],[8,6]]");
    return;
  }

  fruits.sort((a, b) => a[0] - b[0]);

  // Build unique positions including startPos
  const posSet = new Set(fruits.map((f) => f[0]));
  posSet.add(startPos);
  positions = Array.from(posSet).sort((a, b) => a - b);

  fruitsMap = new Map();
  for (const [pos, amt] of fruits) {
    fruitsMap.set(pos, amt);
  }

  container = document.getElementById("game-container");
  container.innerHTML = "";

  // Draw positions
  for (const pos of positions) {
    const posDiv = document.createElement("div");
    posDiv.className = "position";
    posDiv.dataset.pos = pos;

    posDiv.innerHTML = `
      <div class="pos-label">${pos}</div>
      <div class="fruit">${fruitsMap.get(pos) || 0}</div>
    `;
    container.appendChild(posDiv);
  }

  // Add boy
  boy = document.createElement("div");
  boy.className = "boy";
  container.appendChild(boy);
  setBoyPosition(startPos);

  document.getElementById("startBtn").disabled = true;
  animating = true;
  planAndAnimate();
}

function setBoyPosition(pos) {
  const idx = positions.indexOf(pos);
  if (idx === -1) return;
  const posDiv = container.children[idx];
  const leftPx = posDiv.offsetLeft + posDiv.offsetWidth / 2 - boy.offsetWidth / 2;
  boy.style.left = `${leftPx}px`;
}

function planAndAnimate() {
  let maxFruitCount = 0;
  let bestInterval = [startPos, startPos];

  for (let l = 0; l < positions.length; l++) {
    for (let r = l; r < positions.length; r++) {
      if (positions[l] > startPos || positions[r] < startPos) continue;

      const distLeftFirst = Math.abs(startPos - positions[l]) + (positions[r] - positions[l]);
      const distRightFirst = Math.abs(positions[r] - startPos) + (positions[r] - positions[l]);
      const cost = Math.min(distLeftFirst, distRightFirst);

      if (cost <= maxSteps) {
        let sumFruits = 0;
        for (let i = l; i <= r; i++) {
          sumFruits += fruitsMap.get(positions[i]) || 0;
        }
        if (sumFruits > maxFruitCount) {
          maxFruitCount = sumFruits;
          bestInterval = [positions[l], positions[r]];
        }
      }
    }
  }

  animatePath(bestInterval[0], bestInterval[1], maxFruitCount);
}

async function animatePath(leftPos, rightPos, fruitsCollected) {
  const distLeftFirst =
    Math.abs(startPos - leftPos) + (rightPos - leftPos);
  const distRightFirst =
    Math.abs(rightPos - startPos) + (rightPos - leftPos);
  const goLeftFirst = distLeftFirst <= distRightFirst;

  let path = [];

  if (goLeftFirst) {
    for (let pos = startPos; pos >= leftPos; pos--) {
      if (positions.includes(pos)) path.push(pos);
    }
    for (let pos = leftPos + 1; pos <= rightPos; pos++) {
      if (positions.includes(pos)) path.push(pos);
    }
  } else {
    for (let pos = startPos; pos <= rightPos; pos++) {
      if (positions.includes(pos)) path.push(pos);
    }
    for (let pos = rightPos - 1; pos >= leftPos; pos--) {
      if (positions.includes(pos)) path.push(pos);
    }
  }

  for (const pos of path) {
    await moveToPosition(pos);
    harvestAtPosition(pos);
  }

  document.getElementById(
    "status"
  ).textContent = `Total fruits collected: ${fruitsCollected}`;

  animating = false;
  document.getElementById("startBtn").disabled = false;
}

function moveToPosition(pos) {
  return new Promise((resolve) => {
    setBoyPosition(pos);
    // Wait for CSS transition duration (0.5s) + small buffer (100ms)
    setTimeout(resolve, 600);
  });
}

function harvestAtPosition(pos) {
  if (!fruitsMap.has(pos)) return;
  const amt = fruitsMap.get(pos);
  if (amt === 0) return;

  totalFruits += amt;
  fruitsMap.set(pos, 0);

  for (const posDiv of container.children) {
    if (
      posDiv.classList.contains("position") &&
      parseInt(posDiv.dataset.pos) === pos
    ) {
      const fruitDiv = posDiv.querySelector(".fruit");
      fruitDiv.textContent = 0;
      fruitDiv.style.backgroundColor = "#ccc";
      fruitDiv.style.color = "#666";
    }
  }
}