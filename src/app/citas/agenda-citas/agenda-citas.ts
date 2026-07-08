import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CitaService } from '../../services/cita.service';
import { Cita } from '../../models/cita';
import { RouterLink } from '@angular/router';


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


constructor(
private citaService:CitaService
){

this.citas=this.citaService.listar();

}



}