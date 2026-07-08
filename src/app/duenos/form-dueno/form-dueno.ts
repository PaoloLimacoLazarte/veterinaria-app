import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { DuenoService } from '../../services/dueno.service';


@Component({
  selector: 'app-form-dueno',
  standalone:true,
  imports:[ReactiveFormsModule],
  templateUrl:'./form-dueno.html',
  styleUrl:'./form-dueno.css'
})
export class FormDueno {


  formulario;


  constructor(
    private fb:FormBuilder,
    private duenoService:DuenoService
  ){


    this.formulario = this.fb.group({

      nombre:[
        '',
        Validators.required
      ],

      telefono:[
        '',
        Validators.required
      ],

      correo:[
        '',
        [
          Validators.required,
          Validators.email
        ]
      ]

    });


  }



  guardar(){


    if(this.formulario.valid){


      const datos = this.formulario.value;


        this.duenoService.guardar({

          id: Date.now(),

          nombre: datos.nombre ?? '',

          telefono: datos.telefono ?? '',

          correo: datos.correo ?? ''

        });


      alert('Dueño registrado');


      this.formulario.reset();


    }


  }


}