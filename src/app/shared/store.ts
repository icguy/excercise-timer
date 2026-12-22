import { Injectable } from "@angular/core";

export interface Excercise {
  id: string;
  name: string;
  rounds: number;
  intervals: ExcerciseInterval[];
}

export interface ExcerciseInterval {
  seconds: number;
  color: string;
}

@Injectable()
export class Store {

  list(): Excercise[] {
    let excercises: Excercise[] = Object.keys(localStorage)
      .filter(key => key.startsWith('ex_'))
      .map(key => JSON.parse(localStorage.getItem(key) || 'null'))
      .filter(item => item !== null);
    return excercises;
  }

  save(excercise: Excercise) {
    localStorage.setItem(`ex_${excercise.id}`, JSON.stringify(excercise));
  }
  delete(excercise: Excercise) {
    localStorage.removeItem(`ex_${excercise.id}`);
  }
}
