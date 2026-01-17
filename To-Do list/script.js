function addtask(){
    const input =document.getElementById("inputText");
    const taskText = input.value ;
    if (taskText ==""){
        alert("Write something first");
        return;
    }
    let li = document.createElement("li");

    li.innerHTML= '<button onclick = " completeTask(this)" > <i class="ri-checkbox-blank-circle-line"></i></button>' + taskText + '<button onclick = "deleteTask(this)" > <i class="ri-delete-bin-line"></i></button>'

    document.getElementById("listItems").appendChild(li);
    input.value = "";
}
function deleteTask(btn){
    btn.parentElement.remove();
}
function completeTask(btn){
    btn.parentElement.classList.toggle("completed")
}