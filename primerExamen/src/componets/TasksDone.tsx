
import type {TareaHecha} from './taskDone'

type HechasPrpos = {
    tasks: TareaHecha[]
}

export default function TasksDone({tasks}:HechasPrpos){

    

    return(
        <article>
            <h2>Tareas Realizadas</h2>
            <ul>
                {
                    tasks.map((tarea) =>(
                        <li key={tarea.id}>{tarea.texto}</li>
                    ))
                }
            </ul>
        </article>
    );
}