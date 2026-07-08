import { Injectable } from '@angular/core';
import { Mascota } from '../models/mascota';

@Injectable({
  providedIn: 'root'
})
export class MascotaService {

  private mascotas: Mascota[] = [];

  constructor() {
    this.cargar();
  }

  listar(): Mascota[] {
    return this.mascotas;
  }

  guardar(mascota: Mascota): void {

    this.mascotas.push(mascota);

    this.actualizarStorage();

  }

  eliminar(id:number): void {

    this.mascotas = this.mascotas.filter(
      mascota => mascota.id !== id
    );

    this.actualizarStorage();

  }

  private actualizarStorage(): void{

    localStorage.setItem(
      'mascotas',
      JSON.stringify(this.mascotas)
    );

  }

  private cargar(): void{

    const datos = localStorage.getItem('mascotas');

    if(datos){

      this.mascotas = JSON.parse(datos);

    }

  }

}