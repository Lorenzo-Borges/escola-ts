import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CursoEditarRequest } from '../../../models/curso.model';
import { CursoService } from '../../../services/curso.service';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-editar',
  imports: [FormsModule, RouterLink],
  templateUrl: './editar.html',
  styleUrl: './editar.css',
})
export class CursoEditarComponent {
  id: number | undefined = undefined;

  constructor(private cursoService: CursoService,
     private activatedRoute: ActivatedRoute,
    private router: Router) {
      this.id = parseInt(this.activatedRoute.snapshot.paramMap.get("id")!);
      }

  ngOnInit (){
    this.carregarCurso();
  }

form = signal<CursoEditarRequest>({
  nome: "",
  sigla: ""
})

private carregarCurso() {
  this.cursoService.obterPorId(this.id!).subscribe({
    next: (dado) => {
      this.form.update((formAtual) => ({
        ...formAtual,
        nome: dado.nome,
        sigla: dado.sigla
      }));
      //this.form.sigla = dado.sigla;
    }
  })
}

editar() {
this.cursoService.editar(this.id!, this.form()).subscribe({
  next: () => {
    alert("Curso alterado com sucesso");
    this.router.navigate(["/cursos"]);
  },
  error: (erro) => {
    console.error("Ocorreu um erro ao tentar  editar o curso: " + erro);
    alert("Nãofoi possivel alterar o curso");
  }
})
}


}
