// YOUR JAVASCRIPT CODE FOR INDEX.HTML GOES HERE
const form = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const dueDateInput = document.getElementById("dueDate");
const taskTableBody = document.getElementById("taskTableBody");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const taskText = taskInput.value.trim();
  const dueDate = dueDateInput.value;
  const today = new Date().toISOString().split("T")[0];

  if (!taskText || !dueDate) return;

  const row = document.createElement("tr");

  // Task Name
  const taskCell = document.createElement("td");
  taskCell.textContent = taskText;

  // Completion Date
  const completionCell = document.createElement("td");
  completionCell.textContent = "-";

  // Due Date
  const dueCell = document.createElement("td");
  dueCell.textContent = dueDate;

  // Status Cell
  const statusCell = document.createElement("td");
  const isOverdue = dueDate < today;

  if (isOverdue) {
    statusCell.textContent = "Overdue";
    statusCell.className = "status-overdue";
  } else {
    const statusSelect = document.createElement("select");
    statusSelect.innerHTML = `
      <option value="On Process">On Process</option>
      <option value="On">On</option>
      <option value="Completed">Completed</option>
    `;
    statusSelect.className = "status-process";

    statusSelect.onchange = () => {
      const value = statusSelect.value;
      if (value === "Completed") {
        completionCell.textContent = new Date().toISOString().split("T")[0];
        statusSelect.className = "status-completed";
      } else {
        completionCell.textContent = "-";
        statusSelect.className = "status-process";
      }
    };

    statusCell.appendChild(statusSelect);
  }

  // Done Button
  const doneCell = document.createElement("td");
  const doneBtn = document.createElement("button");
  doneBtn.textContent = "✓";
  doneBtn.onclick = () => {
    const now = new Date().toISOString().split("T")[0];
    completionCell.textContent = now;
    if (!isOverdue && statusCell.firstChild.tagName === "SELECT") {
      statusCell.firstChild.value = "Completed";
      statusCell.firstChild.className = "status-completed";
    }
  };
  doneCell.appendChild(doneBtn);

  // Delete Button
  const deleteCell = document.createElement("td");
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑️";
  deleteBtn.onclick = () => row.remove();
  deleteCell.appendChild(deleteBtn);

  // Append all cells
  row.appendChild(taskCell);
  row.appendChild(completionCell);
  row.appendChild(dueCell);
  row.appendChild(statusCell);
  row.appendChild(doneCell);
  row.appendChild(deleteCell);

  taskTableBody.appendChild(row);
  form.reset();
});
