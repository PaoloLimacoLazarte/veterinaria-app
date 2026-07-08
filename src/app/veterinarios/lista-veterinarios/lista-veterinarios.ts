import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { VeterinarioService } from '../../services/veterinario.service';
import { Veterinario } from '../../models/veterinario';


@Component({
  selector: 'app-lista-veterinarios',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './lista-veterinarios.html',
  styleUrl: './lista-veterinarios.css'
})
export class ListaVeterinarios {


  veterinarios: Veterinario[] = [];


  constructor(
    private veterinarioService: VeterinarioService
  ){}


  ngOnInit(){

    this.cargarVeterinarios();

  }


  cargarVeterinarios(){

    this.veterinarios = this.veterinarioService.listar();

  }


  eliminar(id:number){

    this.veterinarioService.eliminar(id);

    this.cargarVeterinarios();

  }


}