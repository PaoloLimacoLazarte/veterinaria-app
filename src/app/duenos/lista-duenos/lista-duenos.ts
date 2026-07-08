import { Component } from '@angular/core';
import { DuenoService } from '../../services/dueno.service';
import { Dueno } from '../../models/dueno';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-lista-duenos',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './lista-duenos.html',
  styleUrl: './lista-duenos.css'
})
export class ListaDuenos {


  duenos: Dueno[] = [];


  constructor(
    private duenoService: DuenoService
  ){

    this.duenos = this.duenoService.listar();

  }


  eliminar(id:number){

    this.duenoService.eliminar(id);

    this.duenos = this.duenoService.listar();

  }


}