import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Itodo } from '../../models/todo';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit, OnChanges {

  constructor() { }

  @ViewChild('todoForm') todoForm! : NgForm

  @Input() getEditobj! : Itodo

  isInEditMode : boolean = false

  @Output() emitnewobj: EventEmitter<Itodo> = new EventEmitter<Itodo>()

  @Output() emitUpdatedObj : EventEmitter<Itodo> = new EventEmitter<Itodo>()

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(!!changes['getEditobj']['currentValue']){
      this.isInEditMode= true
      this.todoForm.form.patchValue(changes['getEditobj']['currentValue'])
    }
  }

  ontodoAdd(){
    if(this.todoForm.valid){
      let todoObj : Itodo = {
        ...this.todoForm.value,
        todoId : Date.now().toString() 
      }
      this.emitnewobj.emit(todoObj)
      this.todoForm.reset()
      
    }
  }

  onUpdate(){
    if(this.todoForm.valid){
      let Updated_Obj : Itodo = {
        ...this.todoForm.value,
        todoId : this.getEditobj.todoId
      }

      this.emitUpdatedObj.emit(Updated_Obj)
      this.isInEditMode=false
      this.todoForm.reset()


    }
  }

}
