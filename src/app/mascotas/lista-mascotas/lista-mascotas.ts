import { Component } from '@angular/core';
import { MascotaService } from '../../services/mascota.service';
import { Mascota } from '../../models/mascota';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-lista-mascotas',
  standalone: true,
  imports: [
    RouterLink,
    NgFor
  ],
  templateUrl: './lista-mascotas.html',
  styleUrl: './lista-mascotas.css',
})
export class ListaMascotas {

  mascotas: Mascota[] = [];

  constructor(
    private mascotaService: MascotaService
  ) {}

  ngOnInit(){

    this.mascotas = this.mascotaService.listar();

  }


  eliminar(id:number){

    this.mascotaService.eliminar(id);

    this.mascotas = this.mascotaService.listar();

  }

}