import AppName from "./assets/Components/AppName"
import AddTodo from "./assets/Components/AddTodo"
import TodoItem1 from "./assets/Components/TodoItem1"
import TodoItem2 from "./assets/Components/TodoItem2"
import "./App.css"


function App() {

  return (
    <center className="todo-contain">
     <AppName/>
     <AddTodo/>
     <div className="items-container">
     <TodoItem1/>
     <TodoItem2/>
     </div>
</center>
  )
}

export default App
