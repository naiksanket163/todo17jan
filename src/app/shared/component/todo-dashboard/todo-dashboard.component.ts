import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';
import { TodoArray } from '../../const/todo';
import { SnackbarService } from '../service/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {

  constructor(
    private _snackbar : SnackbarService
  ) { }

  editobj! : Itodo

  ngOnInit(): void {
  }

  todoArr : Array<Itodo> = TodoArray

  getnewobj(todo : Itodo){
    this.todoArr.push(todo) 
    this._snackbar.openSnackBar(`The todoItem with id ${todo.todoId} is Added successfully !!!`)
    
  }

  geteditobj(todo : Itodo){
    this.editobj= todo
  }

  getupdatedobj(todo : Itodo){
    let getIndex = this.todoArr.findIndex(t => t.todoId === todo.todoId)

    this.todoArr[getIndex]= todo

    this._snackbar.openSnackBar(`The todoItem with id ${todo.todoId} is Updated successfully !!!`)

    
  }

}
