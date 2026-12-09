import AddToDo from "./components/AddToDo";
import AppName from "./components/AppName";
import ToDoItem_1 from "./components/ToDoItem1";
import ToDoItem_2 from "./ToDoItem2";
import "./components/App.css";
function App() {
  return (
    <center className="todo-container">
     <AppName/>
     <AddToDo/>
      <ToDoItem_1/>
      <ToDoItem_2/>
    </center>
  );
}

export default App
