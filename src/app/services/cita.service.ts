import { Injectable } from '@angular/core';
import { Cita } from '../models/cita';

@Injectable({
  providedIn: 'root'
})
export class CitaService {

  private citas: Cita[] = [];

  constructor() {
    this.cargar();
  }

  listar(): Cita[] {
    return this.citas;
  }

  guardar(cita: Cita): void {
    this.citas.push(cita);
    this.actualizarStorage();
  }

  eliminar(id: number): void {
    this.citas = this.citas.filter(
      c => c.id !== id
    );

    this.actualizarStorage();
  }

  actualizarEstado(
    id: number,
    estado: string
  ): void {

    this.citas = this.citas.map(c => {

      if (c.id === id) {
        c.estado = estado;
      }

      return c;

    });

    this.actualizarStorage();

  }

  private actualizarStorage(): void {

    localStorage.setItem(
      'citas',
      JSON.stringify(this.citas)
    );

  }

  private cargar(): void {

    const datos = localStorage.getItem('citas');

    if (datos) {
      this.citas = JSON.parse(datos);
    }

  }

}