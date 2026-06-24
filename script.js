//let write js

Array.from (document.querySelector(".main").getElementsByTagName(".scroll")).forEach(e=> {

    e.addEventListener("click", element=>{
        console.log(e.querySelector(".main").firstElementChild.innerHTML)
    })
    
});