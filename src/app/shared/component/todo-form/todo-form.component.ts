import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../model/todo';
import { TodoserviceService } from '../../service/todoservice.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {

  isineditmode:boolean=false
editobj!:Itodo
  @ViewChild('todoform') todoform!:NgForm
  constructor(private _todoservice:TodoserviceService, private _snackbar:SnackbarService) { }

  ngOnInit(): void {

    this._todoservice.edittodoobjverable
    .subscribe({
      next:data=>{
        this.todoform.form.patchValue(data)
        this.isineditmode=true
        this.editobj=data

      }
    })
  }



onsubmit(){
  if(this.todoform.valid){
    let todoobj:Itodo={
      ...this.todoform.value,
      todoId:Date.now().toString()
    }

    this._todoservice.onaddtodo(todoobj)
    .subscribe({
      next:data=>{
        this._snackbar.opensnackbar(data.msg)
        this.todoform.reset()
      },
      error:err=>{
        console.log(err);
        
      }
    })
  }
}


onupdate(){
  if(this.todoform.valid){
    let updateobj:Itodo={
      ...this.todoform.value,
      todoId:this.editobj.todoId
    }
    this._todoservice.onupdate(updateobj)
    .subscribe({
      next:data=>{
        this._snackbar.opensnackbar(data.msg)
        this.isineditmode = false
        this.todoform.reset()
      }
    })
  }
}













  

}
