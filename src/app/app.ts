import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('proj-formularioAngular');

  aluno = {
    nome: '',
    email: '',
    idade: null,
    senha: '',
    confirmarSenha: '',
    genero: '',
    cidade: '',
    termos: false
  };

  enviado = false;

  senhasIguais() {
    return this.aluno.senha === this.aluno.confirmarSenha;
  }

  onSubmit(form: any) {
    form.control.markAllAsTouched(); // força mostrar erros

  if (form.invalid || !this.senhasIguais()) {
    return;
  }

  this.enviado = true;
  }

}
