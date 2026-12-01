import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/cabecalho/cabecalho';
import { Rodape } from './components/rodape/rodape';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Rodape],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
