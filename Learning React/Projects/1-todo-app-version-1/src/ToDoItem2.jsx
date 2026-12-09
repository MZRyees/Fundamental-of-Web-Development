function ToDoItem_2(){
  let toDoName='Go To College';
  let toDoitem='08/12/2026';
  return(
    <div class="container text-center">
   <div class="row">
    <div class="col-6">
      <h4>{toDoName}</h4>
    </div>
    <div class="col-4">
      <p>{toDoitem}</p>
    </div>
    <div class="col-2">
      <button type="button" class="btn btn-danger">Delete</button>
    </div>
  </div>
  </div>
  )
}
export default ToDoItem_2;