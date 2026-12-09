function ToDoItem_1() {
  let toDoName = 'Buy Milk';
  let toDoDate = '08/12/2026';
  return (
    <div className="container text-center">
      <div className="row">
        <div className="col-6">
          <h4>{toDoName}</h4>
        </div>
        <div className="col-4">
          <p>{toDoDate}</p>
        </div>
        <div className="col-2">
          <button type="button" className="btn btn-danger">Delete</button>
        </div>
      </div>
    </div>
  )
}

export default ToDoItem_1;  