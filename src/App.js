import logo from './logo.svg';
import './App.css';
import Counter from './components/Counter'
import Modal from './components/Modal';
import { useState } from 'react';
import Task from './components/Task';
import Form from './components/Form';

function App() {
  // let tasks =
  // [
  //   {text: "Полить цветы", done: false},
  //   {text: "Сходить в магазин", done: false},
  //   {text: "Выкинуть мусор", done: false},
  //   {text: "Помыть посуду", done: false},
  //   {text: "Уборка в доме", done: false}
  // ];
  let addTask = text =>
  {
    let newTask = [...tasks, {text}];
    setTasks(newTask);
  }
  let doneTask = index =>{
    let newTask =[...tasks];
    newTask[index].done = !newTask[index].done;
    setTasks(newTask);
  }
  let deleteTask = index =>{
    let newTask = [...tasks];
    newTask.splice(index,1);
    setTasks(newTask);
  }
  let [tasks, setTasks] = useState([
    {text: "Полить цветы", done: false},
    {text: "Сходить в магазин", done: false},
    {text: "Выкинуть мусор", done: false},
    {text: "Помыть посуду", done: false},
    {text: "Уборка в доме", done: false}
  ]);
  return (
    <div>
    {/* <Counter/>
    <Modal/> */}
    <Form addTask={addTask}></Form>
      {
        tasks.map
        (
          (task, index) => (
            <Task key={index} task={task} index = {index} doneTask={doneTask} deleteTask = {deleteTask}/>
          )
        )
      }
    </div>
    
    // <div className="App">
    //   <header className="App-header">
    //     <img src={logo} className="App-logo" alt="logo" />
    //     <p>
    //       Edit <code>src/App.js</code> and save to reload.
    //     </p>
    //     <a
    //       className="App-link"
    //       href="https://reactjs.org"
    //       target="_blank"
    //       rel="noopener noreferrer"
    //     >
    //       Learn React
    //     </a>
    //   </header>
    // </div>
  );
}

export default App;
