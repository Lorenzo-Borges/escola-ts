import { Component, signal } from '@angular/core';
import { CursoResponse } from '../../../models/curso.model';
import { CursoService } from '../../../services/curso.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-lista',
  imports: [RouterLink],
  templateUrl: './lista.html',
  styleUrl: './lista.css',
})
export class CursoListaComponent {
  cursos = signal<CursoResponse[]>([]);

  constructor(private cursoService: CursoService){}

  ngOnInit(){
    this.carregarCursos();
  }

  private carregarCursos(){
    this.cursoService.listar().subscribe({
      next: (dados) => this.cursos.set(dados)
    });
  }

  apagar(id: number){

    this.cursoService.apagar(id).subscribe({
      next: () => this.carregarCursos()
    });
  }
  
}
