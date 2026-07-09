import { Producto } from './producto';

export interface Historial {

  id: number;

  citaId: number;

  detalle: string;

  productos: {
    producto: Producto;
    cantidad: number;
  }[];

}