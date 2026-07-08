import { Injectable } from '@angular/core';
import { Cita } from '../models/cita';


@Injectable({
  providedIn:'root'
})
export class CitaService {


private citas:Cita[]=[];


listar():Cita[]{

return this.citas;

}



guardar(cita:Cita){

this.citas.push(cita);

}



eliminar(id:number){

this.citas =
this.citas.filter(c=>c.id!==id);

}


}