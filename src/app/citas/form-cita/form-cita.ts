import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { CitaService } from '../../services/cita.service';
import { MascotaService } from '../../services/mascota.service';
import { VeterinarioService } from '../../services/veterinario.service';

import { Mascota } from '../../models/mascota';
import { Veterinario } from '../../models/veterinario';


@Component({
  selector:'app-form-cita',
  standalone:true,
  imports:[
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl:'./form-cita.html',
  styleUrl:'./form-cita.css'
})
export class FormCita implements OnInit {


formulario;


mascotas:Mascota[]=[];

veterinarios:Veterinario[]=[];



constructor(
 private fb:FormBuilder,
 private citaService:CitaService,
 private mascotaService:MascotaService,
 private veterinarioService:VeterinarioService
){


this.formulario=this.fb.group({

 mascotaId:[
  '',
  Validators.required
 ],

 veterinarioId:[
  '',
  Validators.required
 ],

 fecha:[
  '',
  Validators.required
 ],

 hora:[
  '',
  Validators.required
 ],

 motivo:[
  '',
  Validators.required
 ],

 estado:[
  'Pendiente',
  Validators.required
 ]

});


}



ngOnInit(){

 this.mascotas=this.mascotaService.listar();

 this.veterinarios=this.veterinarioService.listar();

}



guardar(){


if(this.formulario.valid){


const datos=this.formulario.value;


this.citaService.guardar({

 id:Date.now(),

 mascotaId:Number(datos.mascotaId),

 veterinarioId:Number(datos.veterinarioId),

 fecha: datos.fecha ?? '',

 hora: datos.hora ?? '',

 motivo: datos.motivo ?? '',

 estado: datos.estado ?? 'Pendiente'


});


alert('Cita registrada');


this.formulario.reset({
 estado:'Pendiente'
});


}


}


}