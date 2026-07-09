import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CitaService } from '../../services/cita.service';
import { Cita } from '../../models/cita';
import { RouterLink } from '@angular/router';
import { Mascota } from '../../models/mascota';
import { Veterinario } from '../../models/veterinario';
import { MascotaService } from '../../services/mascota.service';
import { VeterinarioService } from '../../services/veterinario.service';


@Component({
selector:'app-agenda-citas',
standalone:true,
imports:[
CommonModule,
RouterLink
],
templateUrl:'./agenda-citas.html',
styleUrl:'./agenda-citas.css'
})
export class AgendaCitas {


citas:Cita[]=[];
mascotas:Mascota[]=[];
veterinarios:Veterinario[]=[];

constructor(
private citaService:CitaService,
private mascotaService:MascotaService,
private veterinarioService:VeterinarioService

){

this.citas=this.citaService.listar();
this.mascotas=this.mascotaService.listar();
this.veterinarios=this.veterinarioService.listar();

}

obtenerMascota(id:number){

const mascota = this.mascotas.find(
  m => m.id === id
);

return mascota?.nombre ?? '';

}



obtenerVeterinario(id:number){

const veterinario = this.veterinarios.find(
  v => v.id === id
);

return veterinario?.nombre ?? '';

}


cambiarEstado(
id:number,
estado:string
){

    this.citaService.actualizarEstado(
    id,
    estado
    );

    this.citas=this.citaService.listar();

    }


}
