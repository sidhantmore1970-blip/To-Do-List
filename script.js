function addTask() {
    var task = document.getElementById("task").value;

    if (task == "") {
        alert("Please enter a task");
    } else {
        var li = document.createElement("li");
        li.innerHTML = task;

        document.getElementById("list").appendChild(li);
        document.getElementById("task").value = "";
    }
}
