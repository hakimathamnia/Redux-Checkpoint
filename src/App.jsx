import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  return (
    <div className="app">
      <h1>ToDo App</h1>
      <p className="subtitle">Gestion des tâches avec Redux</p>
      <AddTask />
      <ListTask />
    </div>
  );
}

export default App;
