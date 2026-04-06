import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './produtos.html',
  styleUrl: './produtos.css'
})
export class Produtos {

  constructor(private router: Router) {}

  produtos = [
    { id: 1, nome: 'Notebook', preco: 3000, descricao: 'Notebook bom', emEstoque: true },
    { id: 2, nome: 'Mouse', preco: 100, descricao: 'Mouse simples', emEstoque: false },
    { id: 3, nome: 'Teclado', preco: 200, descricao: 'Teclado mecânico', emEstoque: true }
  ];

  comprar(id: number) {
    this.router.navigate(['/produto-detalhe', id]);
  }

}
