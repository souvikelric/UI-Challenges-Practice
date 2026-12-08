const buttons = document.querySelectorAll(".key");

let arr = Array.from(buttons);
console.log(arr.map((a) => a.textContent));
