import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../models/todo';
import { SnackbarService } from '../service/snackbar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

  constructor(
    private _snackbar : SnackbarService
  ) { }

  @Input() todoData! : Array<Itodo>

  @Output() emiteditobj : EventEmitter<Itodo> = new EventEmitter<Itodo>()

  ngOnInit(): void {
  }

  onRemove(todo : Itodo){
    let getIndex = this.todoData.findIndex(t => t.todoId === todo.todoId)

    this.todoData.splice(getIndex,1)

    this._snackbar.openSnackBar(`The todoItem with id ${todo.todoId} is removed successfully !!!`)


  } 

  onEdit(todo : Itodo){
    this.emiteditobj.emit(todo)


  }

}
