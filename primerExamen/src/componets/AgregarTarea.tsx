import React, { useState } from "react";
import styles from "./AgregarTarea.module.css"

type Props = {
    onAdd:(tarea:string)=> void
};

export default function AgregarTarea({onAdd}:Props){
    const [text, setText] = useState('');

    const handleSubmit = (e: React.FormEvent)=>{
        e.preventDefault();
        if(!text.trim()) return alert("El campo no puede ir vacio")                
                    console.log(text)
                    onAdd(text)
                    setText('')

    }

    return(
        <form onSubmit={handleSubmit} className={styles.container}>
            <input
             className={styles.cajaTexto}
             type="text"
             placeholder="Agrega tarea"
             value={text}
             onChange={(e)=> setText(e.target.value)}
            
            />
            <button type="submit">Agregar</button>
        </form>
    );
}

