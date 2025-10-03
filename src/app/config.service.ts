import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  // Estas son tus "variables de entorno"
  private readonly config = {
    ADMIN_USER: 'admin',
    ADMIN_PASSWORD: '123456'
  };

  get adminUser(): string {
    return this.config.ADMIN_USER;
  }

  get adminPassword(): string {
    return this.config.ADMIN_PASSWORD;
  }
}