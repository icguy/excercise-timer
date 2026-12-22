import { Component } from "@angular/core";
import { MatButtonModule, MatIconButton } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { Excercise, Store } from "../../infrastructure/store";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
  imports: [
    MatButtonModule,
    MatIconModule,
    RouterLink
  ]
})
export class ListComponent {

  excercises: Excercise[];

  constructor(private store: Store) {
    this.excercises = this.store.list();
  }

  create() {
    // todo
  }
}
