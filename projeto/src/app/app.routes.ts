import { Routes } from '@angular/router';
import { AdicionarUsuario } from './pages/home/home-usuario';
import { Cadastar } from './pages/cadastar/cadastar';
import { ListaFuncionarios } from './pages/lista-funcionarios/lista-funcionarios';
import { CadastrarFuncionario } from './pages/cadastrar-funcionario/cadastrar-funcionario';

export const routes: Routes = [
  { path: '', redirectTo: 'lista-usuarios', pathMatch: 'full' },
  { path: 'lista-usuarios', component: AdicionarUsuario },
  { path: 'cadastrar', component: Cadastar },
  { path: 'lista-funcionarios', component: ListaFuncionarios },
  { path: 'cadastrar-funcionario', component: CadastrarFuncionario },
  { path: '**', redirectTo: 'lista-usuarios' },
];
