
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTable();

function createTask()
{
    let task={

        taskName: document.getElementById("taskname").value,
        descrption: document.getElementById("description").value,
        status: document.getElementById("status").value,
        startDate: document.getElementById("start-date").value,
        endDate: document.getElementById("end-date").value

    }

    if(!task.taskName || !task.startDate)
    {
        alert("Pls Fille required field")
        return
    }

     tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTable();
  clearForm();
  closeModal()
}


function renderTable()
{
    let table=document.getElementById("taskTable");
    
    table.innerHTML=`
    <tr>
    <th>Task Name</th>
     <th>Description</th>
      <th>Start Date</th>
       <th>Status</th>
        <th>End date</th>
         <th></th>
    </tr>`
    

    tasks.forEach((task,index)=>
    
    {
        table.innerHTML+=`
        <tr>
        <td>
        <a href="${task.taskName}" target="_blank">${task.taskName}</a>
        </td>
        <td>${task.descrption}</td>
        <td>${task.startDate}</td>
        <td>
          <select onchange="updateStatus(${index}, this.value)">
            <option value="Not Started" ${task.status === "Not Started" ? "selected" : ""}>Not Started</option>
            <option value="In Progress" ${task.status === "In Progress" ? "selected" : ""}>In Progress</option>
            <option value="Completed" ${task.status === "Completed" ? "selected" : ""}>Completed</option>
          </select>
        </td>
        
        <td>
          ${task.status === "Completed" ? task.endDate : "-"}
        </td>
       
        <td>
    
       <button onclick="deleteTask(${index})">Delete</button>
       </td>
        </tr> 
        `;

    });
        
    }
    function deleteTask(index) {
     tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTable();
}

    function clearForm() {
  document.getElementById("taskname").value = "";
  document.getElementById("description").value = "";
  document.getElementById("start-date").value = "";
  document.getElementById("end-date").value = "";
}

function updateStatus(index, newStatus) {
  tasks[index].status = newStatus;

  
  if (newStatus === "Completed") {
    let today = new Date().toISOString().split("T")[0];
    tasks[index].endDate = today;
  } else {
    tasks[index].endDate = "";
  }

  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTable();
}


function openModal()

{
    document.getElementById("taskModal").style.display="block";

}

function closeModal()
{
    document.getElementById("taskModal").style.display="none";
}
