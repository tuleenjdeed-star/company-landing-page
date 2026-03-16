const menu = document.querySelector(".menu-toggle")
const nav = document.querySelector(".nav-links")

menu.addEventListener("click", () => {
nav.classList.toggle("active")
})
window.addEventListener("scroll", () => {
const navbar = document.querySelector(".navbar");
if(window.scrollY > 50){
navbar.classList.add("scrolled");
}else{
navbar.classList.remove("scrolled");
}
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener("click", function(e){
e.preventDefault();
document.querySelector(this.getAttribute("href")).scrollIntoView({
behavior:"smooth"
});
});
});