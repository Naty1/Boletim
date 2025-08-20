import { Situacao } from "./situacao";

export class Boletim {
  private bim1: number | undefined;
  private bim2: number | undefined;
  private bim3: number | undefined;
  private bim4: number | undefined;
  private mediaParcial: number | undefined;
  private mediaFinal: number | undefined;
  private situacao: Situacao;

  constructor() {
    this.bim1 = undefined;
    this.bim2 = undefined;
    this.bim3 = undefined;
    this.bim4 = undefined;
    this.mediaParcial = undefined;
    this.mediaFinal = undefined;
    this.situacao = Situacao.CURSANDO;
  }

  calcularMediaParcial(b1: number, b2: number, b3: number, b4: number): number {
    this.mediaParcial = (b1 * 2 + b2 * 2 + b3 * 3 + b4 * 3) / 10;
    this.modificarSituacao(this.mediaParcial);
    return this.mediaParcial;
  }

  calcularMediaFinal(notaFinal: number): number | undefined {
    if (this.mediaParcial === undefined) {
      return undefined;
    }
    this.mediaFinal = (this.mediaParcial + notaFinal) / 2;
    this.modificarSituacao(this.mediaFinal);
    return this.mediaFinal;
  }

  private modificarSituacao(media: number) {
    if (media >= 60) {
      this.situacao = Situacao.APROVADO;
    } else if (media >= 10 && media < 60) {
      this.situacao = Situacao.AVFINAL;
    } else {
      this.situacao = Situacao.REPROVADO;
    }
  }

  obterSituacao(): Situacao {
    return this.situacao;
  }
}
