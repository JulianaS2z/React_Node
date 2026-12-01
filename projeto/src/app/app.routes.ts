import { Routes } from '@angular/router';
import { AdicionarUsuario } from './pages/home/home-usuario';
import { Cadastar } from './pages/cadastar/cadastar';

export const routes: Routes = [
  { path: '', component: AdicionarUsuario, pathMatch: 'full' },
  { path: 'lista-usuarios', component: AdicionarUsuario },
  { path: 'cadastrar', component: Cadastar },
];
