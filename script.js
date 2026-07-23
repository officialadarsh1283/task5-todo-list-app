const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
addBtn.addEventListener("click", addTask);
function addTask() {
  let task = taskInput.value;
  if (task === "") {
    alert("Please enter a task.");
    return;
  }
  let li = document.createElement("li");
  li.innerText = task;
  let completeBtn = document.createElement("button");

  completeBtn.innerText = "Complete";
  let deleteBtn = document.createElement("button");
  deleteBtn.innerText = "Delete";
  deleteBtn.innerText = "Delete";
  completeBtn.addEventListener("click", function () {
  li.classList.toggle("completed");
  if(li.classList.contains("completed")){

        completeBtn.innerText = "Completed";
        li.style.color = "#22c55e";
    }

    else{

        completeBtn.innerText = "Complete";

    }
  });

  li.appendChild(completeBtn);
  li.appendChild(deleteBtn);
  deleteBtn.addEventListener("click", function () {
    li.remove();
  });
  taskList.appendChild(li);
  taskInput.value = "";
}
