document.getElementById("open-popup").addEventListener("click",()=>{
    document.getElementById("myPop").style.display = "flex"
    document.getElementById("myPop").style.transition = "1s"

})

document.getElementById("close-popup").addEventListener("click",()=>{
    document.getElementById("myPop").style.display = "none"
})