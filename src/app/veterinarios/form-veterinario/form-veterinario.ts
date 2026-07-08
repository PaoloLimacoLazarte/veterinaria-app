import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { VeterinarioService } from '../../services/veterinario.service';

@Component({
  selector: 'app-form-veterinario',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './form-veterinario.html',
  styleUrl: './form-veterinario.css'
})
export class FormVeterinario {

  formulario: any;

  constructor(
    private fb: FormBuilder,
    private veterinarioService: VeterinarioService
  ) {

    this.formulario = this.fb.group({

      nombre: ['', Validators.required],
      especialidad: ['', Validators.required],
      telefono: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]]

    });

  }

  guardar() {

    if (this.formulario.valid) {

      const veterinario = {

        id: Date.now(),

        nombre: this.formulario.value.nombre,

        especialidad: this.formulario.value.especialidad,

        telefono: this.formulario.value.telefono,

        correo: this.formulario.value.correo

      };


      this.veterinarioService.guardar(veterinario);


      alert('Veterinario registrado');


      this.formulario.reset();

    }

  }

}