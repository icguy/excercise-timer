import { Component, DestroyRef, ElementRef, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { MatIcon } from "@angular/material/icon";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { interval, Subscription } from "rxjs";
import { AudioPlayer } from "../../shared/audio-player/audio-player.service";
import type { Excercise } from "../../shared/store";
import { Store } from "../../shared/store";
import { TimePipe } from "../../shared/time.pipe";
import { MatIconButton } from "@angular/material/button";

@Component({
  selector: 'app-play',
  templateUrl: './play.component.html',
  styleUrls: ['./play.component.scss'],
  imports: [TimePipe, MatIcon, RouterLink, MatIconButton]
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
    private audioPlayer: AudioPlayer,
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
      if (newSeconds < 4) {
        this.audioPlayer.play('beep1.mp3');
      }
    }
    else {
      // advance to the next interval or round
      this.audioPlayer.play('beep2.mp3');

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
