import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { ConfigService } from './config.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('christopher');
  usuario: string = '';
  clave: string = '';
  mensaje: string = '';

  constructor(private configService: ConfigService) {}

  Hola() {
    console.log('Usuario:', this.usuario);
    console.log('Clave:', this.clave);

    if (this.usuario === this.configService.adminUser && 
        this.clave === this.configService.adminPassword) {
      this.mensaje = '✅ Login exitoso';
      console.log('✅ Login exitoso');
      // Aquí puedes redirigir o hacer alguna acción
    } else {
      this.mensaje = '❌ Usuario o clave incorrectos';
      console.log('❌ Credenciales incorrectas');
    }
  }
}