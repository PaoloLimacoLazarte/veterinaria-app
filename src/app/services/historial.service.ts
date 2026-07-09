import { Injectable } from '@angular/core';
import { Historial } from '../models/historial';

@Injectable({
  providedIn: 'root'
})
export class HistorialService {

  private historiales: Historial[] = [];

  constructor() {
    this.cargar();
  }

  listar(): Historial[] {
    return this.historiales;
  }

  guardar(historial: Historial): void {

    this.historiales.push(historial);

    this.actualizarStorage();

  }

  eliminar(id: number): void {

    this.historiales =
      this.historiales.filter(
        h => h.id !== id
      );

    this.actualizarStorage();

  }

  private actualizarStorage(): void {

    localStorage.setItem(
      'historiales',
      JSON.stringify(this.historiales)
    );

  }

  private cargar(): void {

    const datos = localStorage.getItem('historiales');

    if (datos) {

      this.historiales = JSON.parse(datos);

    }

  }

}