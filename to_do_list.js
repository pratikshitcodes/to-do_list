const input=document.querySelector(".task-input");
const addBtn=document.querySelector(".add-btn");
const task_list=document.querySelector(".task-list");
const scoreBox=document.querySelector(".score");

let tasks=JSON.parse(localStorage.getItem("tasks"))||[];
let score=JSON.parse(localStorage.getItem("score"))||0;
scoreBox.innerText = `Score : ${score}`;

function save_localStorage(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
    localStorage.setItem("score",score);
}
function adding_task(){
    const task_to_added=input.value.trim();
    if(task_to_added===""){
        return ;
    }
    const task={
        id:Date.now(),
        text:`${task_to_added}`,
        createdAt:new Date(),
        deadline:new Date(Date.now()+24*60*60*1000),
        status:"pending",
    };
    
    tasks.push(task);
    renderTasks();
    save_localStorage();

    input.value="";
}
function renderTasks(){
    task_list.innerHTML="";
    tasks.forEach((task) => {
        if(task.status==="completed"){
            return ;
        }
        const li=document.createElement("li");
        li.classList.add("task-item");

        const taskText=document.createElement("span");
        taskText.innerText=task.text;

        const deleteBtn=document.createElement("button");
        deleteBtn.innerText="Delete";

        const completeBtn=document.createElement("button");
        completeBtn.innerText="Complete";

        deleteBtn.classList.add("delete-btn");
        deleteBtn.addEventListener("click",function(){
            tasks=tasks.filter((t)=>{
                return t.id!==task.id;
            });
            save_localStorage();
            renderTasks();
        });
        
        completeBtn.classList.add("complete-btn");
        completeBtn.addEventListener("click",function(){
            task.status="completed";
            const task_completedAt=new Date();
            if(task_completedAt<=new Date(task.deadline)){
                score+=10;
            }
            else{
                score-=1;
            }
            scoreBox.innerText=`Score : ${score}`;
            save_localStorage();
            renderTasks();
        });

        li.appendChild(taskText);
        li.appendChild(deleteBtn);
        li.appendChild(completeBtn);

        task_list.appendChild(li);
    });
}
input.addEventListener("keydown",(event)=>{
    if(event.key==="Enter"){
        adding_task();
    }
})
addBtn.addEventListener("click",function(){
    adding_task();
});
renderTasks();