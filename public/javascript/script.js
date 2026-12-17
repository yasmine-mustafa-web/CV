const menuToggle=document.querySelector(".menuToggle");
const navRight=document.querySelector(".navRight");
menuToggle.addEventListener('click', (event) =>{
    navRight.classList.toggle("active");
    event.stopPropagation();
});
window.addEventListener("click" ,(event)=>{
    if (navRight.classList.contains("active") && !navRight.contains(event.target) && !menuToggle.contains(event.target)){
        navRight.classList.remove("active")
    }
})