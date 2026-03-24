let work = [];
let editIndex = -1;

function addTask() {
  const nameInput = document.getElementById("name");
  const startingInput = document.getElementById("starting");
  const endingInput = document.getElementById("ending");

  const name = nameInput.value.trim();
  const starting = startingInput.value.trim();
  const ending = endingInput.value.trim();

  if (name !== "" && starting !== "") {
    if (editIndex === -1) {
     

      const task = new Task(name, starting, ending);
      work.push(task);
      showNotification("Task added successfully!", "success");
    } else {
    


      work[editIndex].nameofthetask = name;
      work[editIndex].startingoftheprogram = starting;
      work[editIndex].endingoftheprogram = ending;
      editIndex = -1;
      document.getElementById("addBtn").textContent = "Add Task";
      showNotification("Task updated successfully!", "info");
    }

    nameInput.value = "";
    startingInput.value = "";
    endingInput.value = "";

    displaytask();
  } else {
    alert("Please fill in the task name and start time.");
  }
}

function displaytask() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  const searchInput = document.getElementById("searchInput");
  const searchTerm = searchInput ? searchInput.value.trim().toLowerCase() : "";

  work.forEach((item, index) => {
    if (searchTerm && !item.nameofthetask.toLowerCase().includes(searchTerm)) {
      return;
    }

    const li = document.createElement("li");

    const infoDiv = document.createElement("div");
    infoDiv.className = "task-info";

    const nameSpan = document.createElement("span");
    nameSpan.className = "task-name";
    nameSpan.textContent = `${index + 1}. ${item.nameofthetask}`;

    const metaDiv = document.createElement("div");
    metaDiv.className = "task-meta";

    const startSpan = document.createElement("span");
    startSpan.textContent = `Start: ${item.startingoftheprogram}`;

    const endSpan = document.createElement("span");
    endSpan.textContent = `End: ${item.endingoftheprogram || 'N/A'}`;

    metaDiv.appendChild(startSpan);
    metaDiv.appendChild(endSpan);

    infoDiv.appendChild(nameSpan);
    infoDiv.appendChild(metaDiv);


    const actionsDiv = document.createElement("div");
    actionsDiv.className = "task-actions";

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "btn-edit";
    editBtn.onclick = () => edittask(index);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "btn-delete";
    deleteBtn.onclick = () => deletetask(index);
    actionsDiv.appendChild(editBtn);
    actionsDiv.appendChild(deleteBtn);
    li.appendChild(infoDiv);
    li.appendChild(actionsDiv);
    list.appendChild(li);
  });
}

function edittask(index) {
  const item = work[index];
  document.getElementById("name").value = item.nameofthetask;
  document.getElementById("starting").value = item.startingoftheprogram;
  document.getElementById("ending").value = item.endingoftheprogram;
  editIndex = index;
  document.getElementById("addBtn").textContent = "Update Task";
}

function deletetask(index) {
  work.splice(index, 1);
  showNotification("Task deleted successfully!", "danger");
  displaytask();
  
  if (editIndex === index) {
    document.getElementById("name").value = "";
    document.getElementById("starting").value = "";
    document.getElementById("ending").value = "";
    editIndex = -1;
    document.getElementById("addBtn").textContent = "Add Task";
  }
}

function showNotification(message, type = "success") {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  setTimeout(() => {
    toast.className = "toast";
  }, 3000);
}
