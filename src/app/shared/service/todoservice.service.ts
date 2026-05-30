import { Injectable } from '@angular/core';
import { Ires, Itodo } from '../model/todo';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoserviceService {

private editobj$ :  Subject<Itodo> = new Subject<Itodo>()

edittodoobjverable = this.editobj$ as Observable<Itodo>


  studentArr:Array<Itodo> = [
    {
      todoItem:'Datta',
      todoId:'12'
    },
    {
      todoItem:'Shivraj',
      todoId:'11'
    },
    {
      todoItem:'Arjun',
      todoId:'14'
    },
    {
      todoItem:'Omkar',
      todoId:'16'
    }

  ]

  constructor() { }

editpatchvalue(etodo:Itodo){
  this.editobj$.next(etodo)
}


  fetchdata():Observable<Itodo[]>{
return of (this.studentArr)
  }

onaddtodo(todo:Itodo):Observable<Ires<Itodo>>{
  this.studentArr.push(todo)
  return of ({
    msg:`Todo Added Successfully`,
    data:todo
  })
}

  onremovetodo(todo:string):Observable<Ires<Itodo>>{
    let getindex = this.studentArr.findIndex(t=>t.todoId===todo)
    let rdata = this.studentArr.splice(getindex,1)
    return of ({
      msg:`Todo Removed Successfully!!!`,
      data:rdata[0]
    })
  }

  onupdate(utodo:Itodo):Observable<Ires<Itodo>>{
    let getindex = this.studentArr.findIndex(t=>t.todoId===utodo.todoId)
    this.studentArr[getindex]=utodo
    return of({
      msg:`Todo Updated Successfully!!!`,
      data:utodo
    })
  }













  
}
