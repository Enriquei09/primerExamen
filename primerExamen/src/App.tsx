import { useState, useEffect  } from 'react'
import './App.css'
import AgregarTarea from './componets/AgregarTarea'
import ListaTareas from './componets/ListaTareas'
import { TAREAS_INICIALES} from "./componets/TAREAS_INICIALES"; // ruta según tu carpeta
import type {Tareea } from "./componets/TAREAS_INICIALES"; // cuando se importa un typo se debe importar de esta manera
import {  TAREAS_HECHAS } from './componets/taskDone';
import type {TareaHecha} from './componets/taskDone'
import TasksDone from './componets/TasksDone';



function App() {

  const [tareas, setTareas] = useState<Tareea[]>(TAREAS_INICIALES);
  const [hechas, setHechas] = useState<TareaHecha[]>(TAREAS_HECHAS);
   
  // se renderiza una vez al iniciar
  useEffect(() =>{
    const saved  = localStorage.getItem("tareas");
    if(saved){
      setTareas(JSON.parse(saved))
    }
  },[]);
  
  // se renderiza cada que el estado de tareas se actualiza
  useEffect(()=>{
    localStorage.setItem("tareas", JSON.stringify(tareas))
  },[tareas])



  const handleAddTarea = (texto:string) => {
    //aqui recibimos la tarea desde el hijo
    setTareas(prev=> [...prev, {
      id:prev.length,
      texto,
      realizada:false
    }]);
    console.log("Tareas en el padre", [...tareas,texto])
  }

  const handleChangeTask = (id:number, nuevoTexto:string)=>{
    setTareas(prev =>
      prev.map(t => 
        t.id === id 
          ? {...t, texto: nuevoTexto}
           :t
      )
    )

  }

  const handleDeteleTask = (id:number) => {
    setTareas( prev => prev.filter(tarea => tarea.id !== id));

  }

  const handleRealizedTask = (id: number,done:boolean) =>{
    setTareas(prev => prev.map(tarea =>
      tarea.id === id
      ? {...tarea, realizada:done}
      : tarea
     ));

     if(done){
      const tarea = tareas.find(t => t.id === id);
      if(tarea){
        setHechas(prev => [...prev,{...tarea, realizada:true}]);
        setTareas(prev => prev.filter(tarea => tarea.id !== id))
      }
     }
  }

  return (
    <section>
      <h1>Lista de Tareas</h1>
      <AgregarTarea onAdd={handleAddTarea}></AgregarTarea>
      <ListaTareas  tareas={tareas} onEdit={handleChangeTask} onDelete={handleDeteleTask} onDone={handleRealizedTask}></ListaTareas>
      <TasksDone tasks={hechas}/>
    </section>
  )
}

export default App
