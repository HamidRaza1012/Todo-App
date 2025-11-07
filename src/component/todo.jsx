// // 



// import { use, useState } from "react";
// import "./todo.css";


// function Todos() {
//   let [Todo, setTodo] = useState("");
//   // console.log(Todo)
//   let [newTodo, setnewTodo] = useState([]);
//   // console.log(newTodo)
//   const [editId, seteditId] = useState("");
//   const [search, setsearch] = useState("");
//   // console.log(search)

//   function handleButton() {
//     if(Todo.trim()==="")return;
//     if (editId) {
//       const updatedTodos = newTodo.map((todo) =>
//         todo.id === editId ? { ...todo, text: Todo } : todo
//       );

//       setnewTodo(updatedTodos);
//       setTodo("");
//       // optionally clear editId after editing
//       seteditId(null);
//     } else {
//       // console.log([...newTodo,{id: Date.now(), text: Todo }])
//       setnewTodo([...newTodo, { id: Date.now(), text: Todo }]);
//       setTodo("");
//     }
//   }


//   function handledelete(id) {
//     setnewTodo(newTodo.filter((todo) => todo.id != id))
//     setnewTodo()

//   }


//   function handleEdt(id) {

//     seteditId(id)
//     let todo1 = newTodo.find((todo) => todo.id === id)
//     setTodo(todo1.text)


//   }


//   const searchfilter = newTodo.filter((todo) => todo.text.toLowerCase().includes(search.toLowerCase()))


//   return (
//     <>
//       <div className="container">
//         <h1>Todo App</h1>
//          <div>
//           <input type="search" className="search" placeholder="Search todos.." value={search} onChange={(e) => setsearch(e.target.value)} />
//          </div>
      
//         <div>
//           <ul className="list">
//             {searchfilter.length > 0 ? (
//               searchfilter.map((todo) => (
//                 <li key={todo.id} style={{ marginBottom: "10px" }} className="list-children">
//                   <span>{todo.text}</span>
//                   <div>
//                      <button
//                     onClick={() => handledelete(todo.id)}
//                     style={{ marginLeft: "10px" }}
//                   >
//                     Delete
//                   </button>
//                   <button
//                     onClick={() => handleEdt(todo.id)}
//                     style={{ marginLeft: "5px" }}
//                   >
//                     Edit
//                   </button>

//                   </div>
              
//                 </li>
//               ))
//             ) : (
//               <p></p>
//             )}
//           </ul>

//         </div>
     
//         <div className="add-container">
//           <span className="">Add new Todo...</span>
//            <input type="text" placeholder="Enter your todo.." className="add"  value={Todo} onChange={(e) => setTodo(e.target.value)} />
//         <button  className="btn" onClick={handleButton} >Add</button>

//         </div>
         
//       </div>
//     </>


//   )
// }

// export default Todos;




import { useState } from "react";
import "./todo.css";

function Todos() {
  const [Todo, setTodo] = useState("");
  const [newTodo, setnewTodo] = useState([]);
  const [editId, seteditId] = useState(null);
  const [search, setsearch] = useState("");

  function handleButton() {
    if (Todo.trim() === "") return;
    if (editId) {
      const updatedTodos = newTodo.map((todo) =>
        todo.id === editId ? { ...todo, text: Todo } : todo
      );
      setnewTodo(updatedTodos);
      setTodo("");
      seteditId(null);
    } else {
      setnewTodo([...newTodo, { id: Date.now(), text: Todo }]);
      setTodo("");
    }
  }

  function handledelete(id) {
    setnewTodo(newTodo.filter((todo) => todo.id !== id));
  }

  function handleEdt(id) {
    const todoToEdit = newTodo.find((todo) => todo.id === id);
    setTodo(todoToEdit.text);
    seteditId(id);
  }

  const searchfilter = newTodo.filter((todo) =>
    todo.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1 className="title">Todo App</h1>

      <div className="search-container">
        <input
          type="search"
          className="search"
          placeholder="Search todos..."
          value={search}
          onChange={(e) => setsearch(e.target.value)}
        />
      </div>

      <ul className="list">
        {searchfilter.length > 0 ? (
          searchfilter.map((todo) => (
            <li key={todo.id} className="list-item">
              <span>{todo.text}</span>
              <div className="btn-group">
                <button onClick={() => handleEdt(todo.id)} className="edit-btn">
                 Edit
                </button>
                <button
                  onClick={() => handledelete(todo.id)}
                  className="delete-btn"
                >
                 Delete
                </button>
              </div>
            </li>
          ))
        ) : (
          <p className="empty">No todos found!</p>
        )}
      </ul>

      <div className="add-container">
        <span>Add a new Todo</span>
        <div className="input-group">
          <input
            type="text"
            placeholder="Enter your todo..."
            className="add"
            value={Todo}
            onChange={(e) => setTodo(e.target.value)}
          />
          <button className="btn" onClick={handleButton}>
            {editId ? "Update" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Todos;
