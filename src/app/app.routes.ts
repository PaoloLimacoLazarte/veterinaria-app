import { Routes } from '@angular/router';

import { Dashboard } from './dashboard/dashboard';
import { ListaMascotas } from './mascotas/lista-mascotas/lista-mascotas';
import { FormMascota } from './mascotas/form-mascota/form-mascota';
import { AgendaCitas } from './citas/agenda-citas/agenda-citas';
import { HistorialMascota } from './historial/historial-mascota/historial-mascota';
import { ListaVeterinarios } from './veterinarios/lista-veterinarios/lista-veterinarios';
import { ListaProductos } from './productos/lista-productos/lista-productos';
import { ListaCategorias } from './categorias/lista-categorias/lista-categorias';
import { ListaEspecialidades } from './especialidades/lista-especialidades/lista-especialidades';
import { FormVeterinario } from './veterinarios/form-veterinario/form-veterinario';
import { ListaDuenos } from './duenos/lista-duenos/lista-duenos';
import { FormDueno } from './duenos/form-dueno/form-dueno';
import { FormCita } from './citas/form-cita/form-cita';
import { FormProducto } from './productos/form-producto/form-producto'

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'mascotas', component: ListaMascotas },
  { path: 'mascotas/nueva', component: FormMascota },
  { path: 'citas', component: AgendaCitas },
  { path: 'historial', component: HistorialMascota },
  { path: 'veterinarios', component: ListaVeterinarios },
  { path: 'productos', component: ListaProductos },
  { path: 'categorias', component: ListaCategorias },
  { path: 'especialidades', component: ListaEspecialidades },
  { path: 'veterinarios/nuevo', component: FormVeterinario },
  { path: 'duenos', component: ListaDuenos },
  { path: 'duenos/nuevo', component: FormDueno },
  { path:'citas/nueva', component:FormCita},
  { path:'productos/nuevo', component:FormProducto}
];