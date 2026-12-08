const buttons = document.querySelectorAll(".key");
const display = document.querySelector("#display");

let arr = Array.from(buttons);

arr.forEach((key) =>
  key.addEventListener("click", (e) => {
    let currDisplay = display.textContent;
    console.log(currDisplay);
    if (currDisplay == "0") display.textContent = "";
    if (e.target.dataset.value) {
      display.textContent += e.target.dataset.value;
    }
  }),
);
