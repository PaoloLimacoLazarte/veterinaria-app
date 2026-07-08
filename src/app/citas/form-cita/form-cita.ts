import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { CitaService } from '../../services/cita.service';


@Component({
  selector: 'app-form-cita',
  standalone:true,
  imports:[
    ReactiveFormsModule
  ],
  templateUrl:'./form-cita.html',
  styleUrl:'./form-cita.css'
})
export class FormCita {


formulario;


constructor(
  private fb:FormBuilder,
  private citaService:CitaService
){


this.formulario=this.fb.group({

  mascota:[
    '',
    Validators.required
  ],

  veterinario:[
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



guardar(){


if(this.formulario.valid){


this.citaService.guardar({

  id:Date.now(),

  mascota:this.formulario.value.mascota ?? '',

  veterinario:this.formulario.value.veterinario ?? '',

  fecha:this.formulario.value.fecha ?? '',

  hora:this.formulario.value.hora ?? '',

  motivo:this.formulario.value.motivo ?? '',

  estado:this.formulario.value.estado ?? 'Pendiente'


});


alert('Cita registrada');


this.formulario.reset({

estado:'Pendiente'

});


}


}


}