import { useSelector, useDispatch } from "react-redux";
import { setFilter } from "../redux/taskSlice";
import Task from "./Task";

const filters = [
  { value: "all", label: "Toutes" },
  { value: "done", label: "Faites" },
  { value: "notDone", label: "Non faites" },
];

function ListTask() {
  const { tasks, filter } = useSelector((state) => state.tasks);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter((task) => {
    if (filter === "done") return task.isDone;
    if (filter === "notDone") return !task.isDone;
    return true;
  });

  const doneCount = tasks.filter((task) => task.isDone).length;

  return (
    <div className="list-task">
      <div className="filters">
        {filters.map((f) => (
          <button
            key={f.value}
            className={filter === f.value ? "active" : ""}
            onClick={() => dispatch(setFilter(f.value))}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filteredTasks.length === 0 ? (
        <p className="empty">Aucune tâche à afficher.</p>
      ) : (
        <ul>
          {filteredTasks.map((task) => (
            <Task key={task.id} task={task} />
          ))}
        </ul>
      )}

      <p className="counter">
        {doneCount} / {tasks.length} tâche(s) terminée(s)
      </p>
    </div>
  );
}

export default ListTask;
