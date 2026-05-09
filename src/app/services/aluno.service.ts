import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {AlunosResponse} from '../models/aluno.model';

@Injectable({
  providedIn: 'root',
})
export class AlunoService {
  set(dados: AlunosResponse[]): void {
    throw new Error('Method not implemented.');
  }
  private baseUrl: string = "https://api.franciscosensaulas.com/";

  constructor(private httpClient: HttpClient){}

  listar(): Observable<AlunosResponse[]>{
    const url = this.baseUrl + "api/v1/escola/alunos";
    return this.httpClient.get<AlunosResponse[]>(url);
  }
}
