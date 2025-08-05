const navBar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".nav-links li");
const gameCards = document.querySelectorAll(".game--card");
const header = document.querySelector(".header");
const closeModal = document.querySelectorAll(".close--modal");
const cartPopUp = document.querySelector(".cart");
const logINButton = document.getElementById("log--in");
const signUpButton = document.getElementById("sign--up");
const loginSignupContainer = document.querySelector(".login--siggnup");
const addToCart = document.querySelectorAll(".add");
const cartItemsList = document.querySelector(".cart--items");
const cartItems = ["zyad", "ahmed", "mohamed", "ali", "sayed"];

navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const sectionId = link.getAttribute("data-section");
    const section = document.getElementById(sectionId);
    const navBarHeight = navBar.offsetHeight;

    if (section) {
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;

      window.scrollTo({
        top: sectionTop - navBarHeight,
        behavior: "smooth",
      });
    }
  });
});

gameCards.forEach((card) => {
  const button = card.querySelector(".add");

  card.addEventListener("mouseover", () => {
    // card.classList.add("hovered");
    // card.classList.remove("animated");
    button.style.visibility = "visible";
    button.style.opacity = 1;
  });

  card.addEventListener("mouseleave", () => {
    // card.classList.remove("hovered");
    // card.classList.add("animated");
    button.style.visibility = "hidden";
    button.style.opacity = 0;
  });
});

window.addEventListener("scroll", () => {
  const headerHeight = header.offsetHeight;
  const navBarHeight = navBar.offsetHeight;

  // Fix navbar when you are about to leave the header (before next section)
  if (window.scrollY >= headerHeight - navBarHeight) {
    navBar.style.position = "fixed";
    navBar.style.top = "0";
    navBar.style.width = "100%";
    navBar.style.zIndex = "1000";
  } else {
    navBar.style.position = "relative";
    navBar.style.top = "auto";
    navBar.style.width = "auto";
  }
});
const openCartButton = document.querySelector(".open--cart");
const overlay = document.getElementById("overlay");
closeModal.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    e.preventDefault();
    cartPopUp.classList.remove("active");
    overlay.classList.remove("active");
  });
});
openCartButton.addEventListener("click", function (e) {
  e.preventDefault();
  cartPopUp.classList.add("active");
  overlay.classList.add("active");
});
document.addEventListener("click", function (e) {
  if (!cartPopUp.contains(e.target) && !openCartButton.contains(e.target)) {
    cartPopUp.classList.remove("active");
  }
});
overlay.addEventListener("click", function () {
  cartPopUp.classList.remove("active");
  overlay.classList.remove("active");
});
logINButton.addEventListener("click", function (e) {
  e.preventDefault();
  loginSignupContainer.classList.remove("hidden");
  overlay.classList.add("active");
});
signUpButton.addEventListener("click", function (e) {
  e.preventDefault();
  loginSignupContainer.classList.remove("hidden");
  overlay.classList.add("active");
});
overlay.addEventListener("click", function () {
  loginSignupContainer.classList.add("hidden");
  overlay.classList.remove("active");
});
addToCart.forEach((button) => {
  button.addEventListener("click", function (e) {
    e.preventDefault();
    const gameName =
      this.parentElement.querySelector(".game--name").textContent;
    const cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];

    if (!cartItems.includes(gameName)) {
      cartItems.push(gameName);
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
      alert(`${gameName} has been added to your cart!`);
    } else {
      alert(`${gameName} is already in your cart!`);
    }
  });
});
localStorage.setItem("cartItems", JSON.stringify(cartItems));
cartItemsList.insertAdjacentElement("beforeend", document.createElement("ul"));
