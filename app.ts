interface Task {
    id: number;
    title: string;
    priority: number
}

class TaskManager {
    private tasks: Task[] =[];

    //add tasks
    public addTask(id: number, title: string, priority: number): void {
        // define a new task
        const newTask: Task = {id, title, priority};
        // action that adds the new task 
        this.tasks.push(newTask)
        console.log(`Added '${title}'`)
    }

    public BadSearchById(targetID: number): Task | null {
        for (let i = 0; this.tasks.length; i++) {
            if (this.tasks[i].id === targetID) {
                return this.tasks[i];
            }
        }

        return null;
    }

   public GoodSearchById(targetID: number): Task | null {
        this.tasks.sort((a, b) => a.id - b.id);

        let left = 0;
        let right = this.tasks.length - 1

        while (left <= right) {
            let mid = Math.floor((left + right)/2) 
            let currentTask = this.tasks[mid]

            if (currentTask.id === targetID) {
                return currentTask
            } else if (currentTask.id < targetID) {
                left = mid + 1
            } else {
                right = mid - 1 
            }
        }

        return null;
    }

    public SortByPriority(): void {
        this.tasks.sort((a, b) => b.priority - a.priority)
    }

    public printTasks(): void {
        console.log("\n--- Currrent Task List ---")
        this.tasks.forEach(t => console.log(`[ID: ${t.id}] ${t.title} - Prirority: ${t.priority}`))
        console.log("--------------\n")
    }
}

// initialize the task manager 
const manager = new TaskManager();

manager.addTask(1, "Watch world Cup", 3)
manager.addTask(10, "Watch netflix", 2)
manager.addTask(467, "Read", 1)
manager.addTask(122, "Go for HatchDev", 3)
manager.addTask(102, "play chess", 2)
manager.addTask(419, "wash the dishes", 2)
manager.addTask(67, "buy coffee", 3)
manager.addTask(69, "attend meeting by 5pm", 3)
manager.addTask(300, "attend math class by 3pm", 3)

manager.printTasks();
const foundTask = manager.GoodSearchById(419)
console.log("Result found:", foundTask)


// sorting
console.log("\n Sorting tasks b highest priority")
manager.SortByPriority()
manager.printTasks()
