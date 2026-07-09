import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CitaService } from '../../services/cita.service';
import { Cita } from '../../models/cita';

import { MascotaService } from '../../services/mascota.service';
import { VeterinarioService } from '../../services/veterinario.service';

import { Producto } from '../../models/producto';
import { ProductoService } from '../../services/producto.service';
import { HistorialService } from '../../services/historial.service';

@Component({
  selector: 'app-historial-mascota',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './historial-mascota.html',
  styleUrl: './historial-mascota.css'
})
export class HistorialMascota {


  citasAtendidas:Cita[]=[];

  citaSeleccionada:Cita | null = null;

  productos:Producto[]=[];

  productoSeleccionado:number | null = null;

  cantidadProducto:number = 1;

  productosRecetados:{
    producto:Producto;
    cantidad:number;
  }[]=[];

  detalle:string = '';

  receta:string = '';

  historiales:any[] = [];

  constructor(

    private citaService:CitaService,
    private mascotaService:MascotaService,
    private veterinarioService:VeterinarioService,
    private productoService:ProductoService,
    private historialService: HistorialService

  ){


    this.cargarCitas();
    this.productos =
    this.productoService.listar();

    this.historiales =
    this.historialService.listar();


  }



  cargarCitas(){

    this.citasAtendidas =
    this.citaService.listar()
    .filter(
      cita => cita.estado === 'Atendida'
    );

  }




  seleccionarCita(cita:Cita){

    this.citaSeleccionada = cita;

    const historial =
    this.obtenerHistorial(cita.id);

    if(historial){

      this.detalle = historial.detalle;

      this.productosRecetados =
      [...historial.productos];

    }else{

      this.detalle='';

      this.productosRecetados=[];

    }

  }



  obtenerMascota(id:number){

    const mascota =
    this.mascotaService.listar()
    .find(
      m => m.id === id
    );

    return mascota?.nombre ?? '';

  }



  obtenerVeterinario(id:number){

    const veterinario =
    this.veterinarioService.listar()
    .find(
      v => v.id === id
    );

    return veterinario?.nombre ?? '';

  }

  obtenerHistorial(citaId:number){

    return this.historiales.find(

      h => h.citaId === citaId

    );

  }


  guardarHistorial(){

    if(this.citaSeleccionada){

      this.historialService.guardar({

        id: Date.now(),

        citaId: this.citaSeleccionada.id,

        detalle: this.detalle,

        productos: this.productosRecetados

      });

      for(const item of this.productosRecetados){

        this.productoService.actualizarStock(

          item.producto.id,

          item.cantidad

        );

      }

      this.historiales =
      this.historialService.listar();
      

      alert('Historial guardado');

      this.detalle = '';

      this.productosRecetados = [];

      this.productoSeleccionado = null;

      this.cantidadProducto = 1;

      this.cargarCitas();

    }

  }

  agregarProducto() {

    if (
      this.productoSeleccionado == null ||
      this.cantidadProducto <= 0
    ) {
      return;
    }

    const producto = this.productos.find(
      p => p.id === this.productoSeleccionado
    );

    if (!producto) {
      return;
    }

    if (producto.stock < this.cantidadProducto) {

      alert('No hay suficiente stock.');

      return;

    }

    this.productosRecetados.push({

      producto: producto,

      cantidad: this.cantidadProducto

    });

    this.productoSeleccionado = null;

    this.cantidadProducto = 1;

  }

  eliminarProducto(indice:number){

    this.productosRecetados.splice(indice,1);

  }

}