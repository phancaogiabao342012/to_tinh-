const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const title = document.querySelector("h1");

let posX = 0;
let posY = 0;

yesBtn.addEventListener("click", () => {
	title.textContent = "uk kệ m ❤️";
	noBtn.style.display = "none";
});

noBtn.addEventListener("click", () => {
	const rect = noBtn.getBoundingClientRect();
	const padding = 20;

	const minDx = -(rect.left - padding);
	const maxDx = window.innerWidth - rect.right - padding;
	const minDy = -(rect.top - padding);
	const maxDy = window.innerHeight - rect.bottom - padding;

	let dx = Math.floor(Math.random() * 240) - 120;
	let dy = Math.floor(Math.random() * 180) - 90;

	if (Math.abs(dx) < 50) dx = dx >= 0 ? 70 : -70;
	if (Math.abs(dy) < 40) dy = dy >= 0 ? 60 : -60;

	dx = Math.max(minDx, Math.min(maxDx, dx));
	dy = Math.max(minDy, Math.min(maxDy, dy));

	posX += dx;
	posY += dy;

	noBtn.style.transform = translate(${posX}px, ${posY}px);
});
