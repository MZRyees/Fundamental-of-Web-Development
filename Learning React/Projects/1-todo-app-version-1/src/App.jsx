import AddToDo from "./components/AddToDo";
import AppName from "./components/AppName";
import ToDoItem_1 from "./components/ToDoItem1";
function App() {
  return (
    <center class="todo-container">
     <AppName/>
     <AddToDo/>
      <ToDoItem_1/>
  <div class="row">
    <div class="col-6">
      Go To College
    </div>
    <div class="col-4">
      08/12/2026
    </div>
    <div class="col-2">
      <button type="button" class="btn btn-danger">Delete</button>
    </div>
  </div>
    </center>
  );
}

export default App
