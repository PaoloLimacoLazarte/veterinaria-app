import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { MascotaService } from '../../services/mascota.service';
import { DuenoService } from '../../services/dueno.service';
import { Dueno } from '../../models/dueno';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-form-mascota',
  standalone:true,
  imports:[
    ReactiveFormsModule,
    CommonModule
  ],
  templateUrl:'./form-mascota.html',
  styleUrl:'./form-mascota.css'
})
export class FormMascota implements OnInit {


  formulario;


  duenos:Dueno[]=[];



  constructor(
    private fb:FormBuilder,
    private mascotaService:MascotaService,
    private duenoService:DuenoService
  ){


    this.formulario=this.fb.group({

      nombre:[
        '',
        Validators.required
      ],

      especie:[
        '',
        Validators.required
      ],

      raza:[
        '',
        Validators.required
      ],

      edad:[
        0,
        Validators.required
      ],

      sexo:[
        '',
        Validators.required
      ],

      duenoId:[
        '',
        Validators.required
      ]

    });


  }



  ngOnInit(){
    this.duenos = this.duenoService.listar();
  }



  guardar(){


    if(this.formulario.valid){


      this.mascotaService.guardar({

        id:Date.now(),

        nombre:this.formulario.value.nombre ?? '',

        especie:this.formulario.value.especie ?? '',

        raza:this.formulario.value.raza ?? '',

        edad:this.formulario.value.edad ?? 0,

        sexo:this.formulario.value.sexo ?? '',

        duenoId:Number(this.formulario.value.duenoId)

      });



      alert('Mascota registrada');


      this.formulario.reset();


    }


  }


}