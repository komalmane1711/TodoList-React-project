// import { listen } from "express/lib/application";
import React,{ useState }from "react";
import TodoList from './TodoList';
const TodoApp = () => {
// create state variable-to store task

const [task,setTask]=useState(" ");
const [todos,setTodos]=useState([]);

const deleteHandler=(indexvalue)=>{
  const newTodos=todos.filter((todo,index)=>index!==indexvalue)
  setTodos(newTodos)

  
}
// inbulit object is event,e etc any
// target is  variable  and value is attribute
  function func1(e){
    console.log(e.target.value);
    setTask(e.target.value);
  }

  // const submitHandler=()=>{
  // }   ARROW FUNCTION ***********


  function submitHandler(e){
    // avoid default property(reloding) of form -preventDefault() function 
    e.preventDefault();
    console.log(task);
    // **************... called spread operator -used to combine the arrays**********
    const List=[...todos,task];
    setTodos(List);
setTask("")
    console.log(List)
  }
  return (
    <div>
      <div className="card" style={{width: "18rem"}}>
        <div className="card-body">
          <h5 className="card-title">Todo List Items</h5>
          <form onSubmit={submitHandler}>
            <input type="text" name="task" value={task} onChange={func1}/>
            <input type="submit" value="Add" name="Add"/>
          
          </form>
           <TodoList todos={todos} deleteHandler={deleteHandler}/>
        </div>
      </div>
    </div>
  );
};

export default TodoApp;
