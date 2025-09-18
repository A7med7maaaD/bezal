// Select the navbar element
let navbar = document.querySelector(".navbar");
let iamgeSrc = document.querySelector(".navbar img") 

function handleScroll() {
  if (window.scrollY >= 50) {
    navbar.classList.add("stack");
    iamgeSrc.src="bezel images/logo-dark.png"
  } else {
    navbar.classList.remove("stack");
    iamgeSrc.src="bezel images/logo-light.png"
  }
}

window.addEventListener("scroll", handleScroll);