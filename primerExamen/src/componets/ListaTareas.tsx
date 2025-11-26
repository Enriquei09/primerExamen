import styles from "./ListaTareas.module.css";
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit';
import { red } from "@mui/material/colors";
import type { Tareea } from "./TAREAS_INICIALES";
import {  useState } from "react";


type TareasProps = {
    tareas:Tareea[];
    onEdit: (id:number, nuevoTexto:string) => void;
    onDelete: (id:number) => void
    onDone:(id:number, done:boolean) => void
}


export default function ListaTareas({tareas, onEdit, onDelete, onDone}:TareasProps){

    const [editingId, setEditingId] = useState<number | null>(null);
    const [editText, setEditText] = useState("");

    const empezarEdicion = (tarea:Tareea)=>{
        setEditingId(tarea.id);
        setEditText(tarea.texto)
    }

    const guardarEdicion = () => {
        if (editingId === null) return;
        if(!editText.trim()) return alert("El campo no puede ir vacio");
        onEdit(editingId,editText);
        setEditingId(null);
        setEditText('');
    }

    return(
        <ul className= {styles.containerUl}>
            {tareas.map((tarea)=>

                <li key={tarea.id}>
                    {editingId === tarea.id ? (
                        <>
                            <input value={editText} onChange={(e) => setEditText(e.target.value)}/>
                            <button onClick={guardarEdicion}>Guardar</button>
                            <button onClick={()=> setEditingId(null)}>Cancelar</button>
                        </>
                    ):(
                        <>
                            <input type="checkbox" checked={tarea.realizada} onChange={e => onDone(tarea.id, e.target.checked)}/>
                            <span>{tarea.texto}</span>
                            <button onClick={() => empezarEdicion(tarea)} ><EditIcon></EditIcon></button>
                            <button onClick={()=> onDelete(tarea.id)}><DeleteIcon sx={{color: red[500]}}/></button>
                    
                        </>
                    )                    
                    
                    }
                    
                </li>
            
            )}

        </ul>
    )
}