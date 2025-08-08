const loading = document.querySelector('#loading');
window.addEventListener('load', () => {
  loading.classList.add('loaded');
})

const buttons = document.querySelectorAll(".filter-btn");
const listItems = document.querySelectorAll(".lineup-list li");

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function() {
    const range = this.getAttribute("data-range");

    for (let j = 0; j < listItems.length; j++) {
      const priceText = listItems[j].querySelector(".price").textContent;
      const priceNum = parseInt(
        priceText.replace(/[^0-9]/g, "")
      );

      let show = false;
      if (range === "low" && priceNum <= 40000) {
        show = true;
      } else if (range === "mid" && priceNum > 40000 && priceNum <= 70000) {
        show = true;
      } else if (range === "high" && priceNum > 70000) {
        show = true;
      } else if (range === "all") {
        show = true;
      }

      if (show) {
        listItems[j].style.display = "block";
      } else {
        listItems[j].style.display = "none";
      }
    }
  });
}

const check = document.getElementById("check");
const btn = document.getElementById("btn");

check.addEventListener("change", function () {
  btn.disabled = !check.checked;
});