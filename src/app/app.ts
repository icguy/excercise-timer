import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Store } from "./shared/store";

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  template: '<router-outlet />',
})
export class App {
  protected readonly title = signal('excercise-timer');

  constructor(private store: Store) {
    // todo remove this
    let excercises = [
      {
        id: '1', name: 'Hosszú nyújtás', rounds: 1, intervals: [
          { color: '#aaffaa', seconds: 5 },
          { color: '#ffaaaa', seconds: 30 },
        ]
      },
      {
        id: '2', name: 'Váltott nyújtás', rounds: 9, intervals: [
          { color: '#aaffaa', seconds: 8 },
          { color: '#aaaaff', seconds: 8 }
        ]
      },
    ];
    this.store.save(excercises[0]);
    this.store.save(excercises[1]);
  }
}
