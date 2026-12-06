import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  standalone: true,
  selector: 'app-inicio',
  templateUrl: './inicio.html',
})
export class Inicio {
  protected readonly categorias = [
    'Alimentos',
    'Bebidas',
    'Roupas e uniformes',
    'Móveis',
    'Eletrônicos',
    'Material de limpeza',
    'Higiene e cuidados',
    'Brinquedos',
  ];
}
