import { Injectable } from '@angular/core';
import { Dueno } from '../models/dueno';


@Injectable({
  providedIn: 'root'
})
export class DuenoService {


  private duenos: Dueno[] = [];


  constructor(){

    this.cargar();

  }


  listar(): Dueno[] {

    return this.duenos;

  }


  guardar(dueno:Dueno):void {

    this.duenos.push(dueno);

    this.actualizarStorage();

  }


  eliminar(id:number):void {

    this.duenos = this.duenos.filter(
      d => d.id !== id
    );

    this.actualizarStorage();

  }


  private actualizarStorage():void {

    localStorage.setItem(
      'duenos',
      JSON.stringify(this.duenos)
    );

  }


  private cargar():void {

    const datos = localStorage.getItem('duenos');


    if(datos){

      this.duenos = JSON.parse(datos);

    }

  }


}