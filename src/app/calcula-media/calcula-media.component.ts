import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Situacao } from './situacao';
import { Boletim } from './boletim';

@Component({
  selector: 'app-calcula-media',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calcula-media.html',
  styleUrls: ['./calcula-media.css']
})
export class CalculaMediaComponent {
  mediaParcial: number | undefined;
  mediaFinal: number | undefined;
  situacao: Situacao;
  boletim: Boletim;

  constructor() {
    this.mediaParcial = undefined;
    this.mediaFinal = undefined;
    this.situacao = Situacao.CURSANDO;
    this.boletim = new Boletim();
  }

  calcularMediaParcial(b1: number, b2: number, b3: number, b4: number) {
    this.mediaParcial = this.boletim.calcularMediaParcial(b1, b2, b3, b4);
    this.situacao = this.boletim.obterSituacao();
  }

  calcularMediaFinal(notaFinal: number) {
    this.mediaFinal = this.boletim.calcularMediaFinal(notaFinal);
    this.situacao = this.boletim.obterSituacao();
  }
}
