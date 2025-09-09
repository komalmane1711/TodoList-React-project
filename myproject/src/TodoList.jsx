import React,{useState} from 'react'

const TodoList = ({todos,deleteHandler}) => {
  return (
    <div>
       
      {todos.map((task,index)=>
        <div key={index}>
                {/* &nbsp -used for single space  */}
                <h5>{task} &nbsp; &nbsp; <button onClick={()=>deleteHandler(index)}>Delete</button></h5>
          </div>
          )}
    </div>
  )
}

export default TodoList
