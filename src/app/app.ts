import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('christopher');
  usuario: string = '';
  clave: string = '';

  Hola() {
    console.log('Usuario:', this.usuario);
    console.log('Clave:', this.clave);
  }
}
