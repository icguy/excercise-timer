import { Component } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { RouterLink } from "@angular/router";
import { Excercise, Store } from "../../shared/store";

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
