import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AlunosResponse } from '../../../models/aluno.model';
import { AlunoService } from '../../../services/aluno.service';

@Component({
  selector: 'app-lista',
  imports: [RouterLink],
  templateUrl: './lista.html',
  styleUrl: './lista.css',
})
export class AlunosListaComponent {
  alunos = signal<AlunosResponse[]>([])

  constructor(private alunoService: AlunoService){}
  
  ngOninit(){
    this.carregarAlunos()
  }

  private carregarAlunos(){
    this.alunoService.listar().subscribe({
      next: (dados) => this.alunos.set(dados)
    })
  }


}
