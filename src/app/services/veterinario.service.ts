import { Injectable } from '@angular/core';
import { Veterinario } from '../models/veterinario';

@Injectable({
  providedIn: 'root'
})
export class VeterinarioService {

  private veterinarios: Veterinario[] = [];

  constructor() {
    this.cargar();
  }

  listar(): Veterinario[] {
    return this.veterinarios;
  }

  guardar(veterinario: Veterinario): void {
    this.veterinarios.push(veterinario);
    this.actualizarStorage();
  }

  eliminar(id: number): void {
    this.veterinarios = this.veterinarios.filter(v => v.id !== id);
    this.actualizarStorage();
  }

  private actualizarStorage(): void {
    localStorage.setItem(
      'veterinarios',
      JSON.stringify(this.veterinarios)
    );
  }

  private cargar(): void {
    const datos = localStorage.getItem('veterinarios');
    if (datos) {
      this.veterinarios = JSON.parse(datos);
    }
  }
}