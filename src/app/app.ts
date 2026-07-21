import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Exercicios } from './componentes/exercicios/exercicios';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Exercicios],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('exercicio-angular-02');
}
