import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-produto-detalhe',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './produto-detalhe.html',
  styleUrl: './produto-detalhe.css'
})
export class ProdutoDetalhe {

  produto: any;

  produtos = [
    { id: 1, nome: 'Notebook', preco: 3000, descricao: 'Notebook bom', emEstoque: true },
    { id: 2, nome: 'Mouse', preco: 100, descricao: 'Mouse simples', emEstoque: false },
    { id: 3, nome: 'Teclado', preco: 200, descricao: 'Teclado mecânico', emEstoque: true }
  ];

  constructor(private route: ActivatedRoute) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produto = this.produtos.find(p => p.id === id);
  }

}
