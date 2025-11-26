export type  TareaHecha= {
    id:number,
    texto:string;
    realizada:boolean
}

export const TAREAS_HECHAS: TareaHecha[] = [
  {
    id: 0,
    texto: "Cocinar",
    realizada: true
  },{
    id: 1,
    texto: "Abrir Papeleria",
    realizada: true
  },{
    id: 2,
    texto: "Enviar mensaje a lili",
    realizada: true
  },
]