const form = document.querySelector("#new-task-form");
const input = document.querySelector("#new-task-input");
const list_el = document.querySelector("#tasks");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const task = input.value;
  if (task === "") {
    alert("pls enter task");
  }

  const taskinput = document.createElement("input");
  const actionDiv = document.createElement("div");
  const editBtn = document.createElement("button");
  const deleteBtn = document.createElement("button");

  // edit button and delete button
  editBtn.innerText = "Edit";
  deleteBtn.innerText = "Delete";
  actionDiv.classList.add("container");
  actionDiv.appendChild(editBtn);
  actionDiv.appendChild(deleteBtn);
  list_el.appendChild(actionDiv);

  // task input
  list_el.appendChild(taskinput);
  taskinput.value = task;
  taskinput.setAttribute("readonly", "readonly");
  // Clear
  input.value = "";

  // edit button functionality
  editBtn.addEventListener("click", () => {
    if (editBtn.innerText.toLowerCase() == "edit") {
      taskinput.removeAttribute("readonly");
      taskinput.focus();
      editBtn.innerText = "Save";
    } else {
      taskinput.setAttribute("readonly", "readonly");
      editBtn.innerText = "Edit";
    }
  });

    // delete button functionality
    deleteBtn.addEventListener("click", () => {
        list_el.removeChild(actionDiv);
        list_el.removeChild(taskinput);
    })
});
