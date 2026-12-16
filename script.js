const inp = document.getElementById("box");
const list = document.querySelector(".list-container");

function AddTask(){
     if(inp.value  === ''){
        alert("You must write Something");
     }
     else{
      let li = document.createElement("li");
        li.innerHTML = inp.value;
        list.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML ="\u00d7";
        li.appendChild(span);
     }
      inp.value = ""; 
      saveData();
}
list.addEventListener("click", function(e){
          
         if(e.target.tagName === "LI"){
            e.target.classList.toggle("checked");
             saveData();
         }
         else if(e.target.tagName === "SPAN"){
            e.target.parentElement.remove();
             saveData();
         }
},false);

function saveData(){
     localStorage.setItem("data",list.innerHTML);
}
function showTask(){
     list.innerHTML = localStorage.getItem("data");
}
showTask();