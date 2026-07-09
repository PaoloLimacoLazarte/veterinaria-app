import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductoService } from '../../services/producto.service';


@Component({
selector:'app-form-producto',
standalone:true,
imports:[
ReactiveFormsModule
],
templateUrl:'./form-producto.html',
styleUrl:'./form-producto.css'
})
export class FormProducto {


formulario;


constructor(
private fb:FormBuilder,
private productoService:ProductoService
){


this.formulario=this.fb.group({

nombre:[
'',
Validators.required
],

categoria:[
'',
Validators.required
],

precio:[
0,
Validators.required
],

stock:[
0,
Validators.required
]


});


}



guardar(){


if(this.formulario.valid){


this.productoService.guardar({

id:Date.now(),

nombre:
this.formulario.value.nombre ?? '',

categoria:
this.formulario.value.categoria ?? '',

precio:
Number(this.formulario.value.precio),

stock:
Number(this.formulario.value.stock)

});


alert('Producto registrado');


this.formulario.reset();


}


}


}