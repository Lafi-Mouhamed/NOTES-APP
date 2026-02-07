const notescontainer=document.querySelector('.notescontainer');
const createbtn=document.querySelector('.btn');
let notes= document.querySelectorAll('.input-box')

createbtn.addEventListener("click",()=>{
    let inputbox=document.createElement("div");
    let image=document.createElement("img");
    inputbox.className="input-box";
    inputbox.setAttribute("contenteditable","true");
    image.src="images/delete.png";
    inputbox.appendChild(image);
    notescontainer.appendChild(inputbox);
    
})
notescontainer.addEventListener("click", (e) => {
    if (e.target.tagName === "IMG") {
        e.target.parentElement.remove();
        updateStorage();
    }
});

notescontainer.addEventListener("keyup", () => { // "notescontainer" represents any node
    updateStorage();
});

function updateStorage(){
    localStorage.setItem("notes",notescontainer.innerHTML)
}
function getStorage(){
    notescontainer.innerHTML = localStorage.getItem("notes");
}
getStorage();