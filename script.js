const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav");

if (menu && nav) {
  menu.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("open", !open);
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menu.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    }
  });
}

const form = document.querySelector("#value-form");
const rank = document.querySelector("#card-rank");
const result = document.querySelector("#value-result");

if (form && rank && result) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = rank.value;

    if (!selected) {
      result.textContent = "Choose a rank to see its blackjack value.";
    } else if (selected === "ace") {
      result.textContent = "An Ace is worth 1 or 11, whichever fits the hand.";
    } else if (["jack", "queen", "king"].includes(selected)) {
      result.textContent = `${selected[0].toUpperCase()}${selected.slice(1)} is worth 10 points.`;
    } else {
      result.textContent = `${selected} is worth ${selected} point${selected === "1" ? "" : "s"}.`;
    }
  });
}
