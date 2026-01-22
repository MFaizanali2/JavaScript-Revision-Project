const task = [];

let input = document.getElementById("input");
let btn = document.getElementById("addBtn");
let list = document.getElementById("todo-list");

input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    btn.click();
    return
  }
});

btn.addEventListener("click", function () {
  let addTask = input.value;
  console.log(addTask);

  if (addTask === "") {
    alert("Plz Enter Value");
    return;
  }

  task.push(addTask);
  console.log(task);

  let li = document.createElement("li");
  // li.innerText = addTask

  let span = document.createElement("span");
  span.innerText = addTask;

  let delbtn = document.createElement("button");
  delbtn.innerText = "Delete";
  delbtn.style.marginRight = "10px";
  delbtn.classList.add("delete-btn");

  delbtn.addEventListener("click", function () {
    li.remove()
  });

  let update = document.createElement("button");
  update.innerText = "Update";
  update.style.marginRight = "10px";
  update.classList.add("update-btn");


  update.addEventListener("click", function () {
    let newText = prompt("Enter Your Value", span.innerText)
    if(newText !== "" && newText !== ""){
        span.innerText = newText
    }
  });

  li.appendChild(delbtn);
  li.appendChild(update);
  li.appendChild(span);
  list.appendChild(li);

  input.value = "";
});
