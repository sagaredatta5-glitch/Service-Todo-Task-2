import { Component, OnInit } from '@angular/core';
import { TodoserviceService } from '../../service/todoservice.service';
import { Itodo } from '../../model/todo';
import { SnackbarService } from '../../service/snackbar.service';
import { MatDialog, MatDialogConfig, MatDialogRef } from '@angular/material/dialog';
import { GetconfirmationComponent } from '../getconfirmation/getconfirmation.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  todoArry:Array<Itodo> = []

  constructor(private _todoservice:TodoserviceService , private _snackbar:SnackbarService, private _matdilog:MatDialog) { }

  ngOnInit(): void {

    this._todoservice.fetchdata()
    .subscribe({
      next:data=>{
        this.todoArry=data
      },
      error:err=>{
        console.log(err);
        
      }
    })

  }


  onremove(todoid:string){
let configm = new MatDialogConfig()
configm.width='400px',
configm.data=`Are You Sure Remove Data`,
configm.disableClose=true


let matdilog = this._matdilog.open(GetconfirmationComponent,configm)
matdilog.afterClosed().subscribe(isconfir=>{
  if(isconfir){
this._todoservice.onremovetodo(todoid)
    .subscribe({
      next:data=>{
        this._snackbar.opensnackbar(data.msg)
      },
      error:err=>{
        this._snackbar.opensnackbar(err.msg)
      }
    })
  }
})

    
  }

onedit(todo:Itodo){
  this._todoservice.editpatchvalue(todo)
}

  }
