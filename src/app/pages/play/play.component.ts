import { Component, computed, DestroyRef, effect, ElementRef, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { MatIconButton } from "@angular/material/button";
import { MatIcon } from "@angular/material/icon";
import { ActivatedRoute } from "@angular/router";
import { interval, Subscription } from "rxjs";
import type { Excercise } from "../../infrastructure/store";
import { Store } from "../../infrastructure/store";
import { TimePipe } from "../../infrastructure/time.pipe";

@Component({
  selector: 'app-play',
  templateUrl: './play.component.html',
  styleUrls: ['./play.component.scss'],
  imports: [TimePipe, MatIcon]
})
export class PlayComponent {

  intervalIdx = signal(0);
  round = signal(1);
  seconds = signal(0);
  playing = signal(false);

  private sub?: Subscription;
  private excercise: Excercise;

  constructor(
    private route: ActivatedRoute,
    private store: Store,
    private destroyRef: DestroyRef,
    private host: ElementRef,
  ) {
    let id = this.route.snapshot.paramMap.get('id');
    let excercise = this.store.list().find(e => e.id === id);
    if (!excercise) {
      throw new Error('Excercise not found');
    }
    this.excercise = excercise;
    this.reset();
  }

  reset() {
    this.sub?.unsubscribe();
    this.playing.set(false);
    this.setActive(0, 1);
  }

  start() {
    this.playing.set(true);
    this.sub = interval(1000)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.step());
  }

  pause() {
    this.playing.set(false);
    this.sub?.unsubscribe();
  }

  private step() {
    let newSeconds = this.seconds() - 1;
    if (newSeconds > 0) {
      this.seconds.set(newSeconds);
    }
    else {
      // advance to the next interval or round
      let nextIntervalIdx = this.intervalIdx() + 1;
      if (nextIntervalIdx < this.excercise.intervals.length) {
        this.setActive(nextIntervalIdx, this.round());
      } else {
        let nextRound = this.round() + 1;
        if (nextRound <= this.excercise.rounds) {
          this.setActive(0, nextRound);
        } else {
          this.reset();
        }
      }
    }
  }

  private setActive(intervalIdx: number, round: number) {
    this.intervalIdx.set(intervalIdx);
    this.round.set(round);
    this.seconds.set(this.excercise.intervals[intervalIdx].seconds);
    this.host.nativeElement.style.backgroundColor = this.excercise.intervals[intervalIdx].color;
  }
}
