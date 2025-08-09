let taskBar = document.querySelector(".task-bar");
let taskNo = document.querySelector(".task-no");
let btn = document.querySelector(".BTN");
let no = 0;
let task = document.querySelector(".task");
let div = document.createElement("div");
let tick = document.querySelector(".tick");
let tickIcon = document.querySelector(".tick-icon");
div.style.backgroundColor = "pink";
function addTickListener(taskElement) {
    let tick = taskElement.querySelector(".tick");
    let tickIcon = taskElement.querySelector(".tick-icon");
    let toggle = true;

    tick.addEventListener("click", () => {
        tickIcon.style.display = toggle ? "block" : "none";
        toggle = !toggle;
    });
}
function addDeleteListener(taskElement)
{
    let deleteButton = taskElement.querySelector(".del");
    deleteButton.addEventListener("click",()=>
    {
        taskElement.style.display = "none";
    }
    )

}


btn.addEventListener("click",()=>
{

        let newTask = task.cloneNode(true);
        newTask.style.display = "block";
        let input = newTask.querySelector("input");
        input.value = "";
        taskBar.appendChild(newTask);
        addTickListener(newTask);
        addDeleteListener(newTask);
})


