import { Injectable } from "@angular/core";
import { Subject, switchMap } from "rxjs";

@Injectable()
export class AudioPlayer {
  private cache: Map<string, HTMLAudioElement> = new Map();
  private player = new Subject<HTMLAudioElement>();

  constructor() {
    this.player.pipe(
      switchMap(audio => new Promise<void>(res => {
        audio.play();
        audio.addEventListener('ended', () => {
          audio.currentTime = 0;
          res();
        });
      }))
    ).subscribe();
  }

  play(url: string, cache: boolean = true) {
    let audio: HTMLAudioElement;
    if (cache && this.cache.has(url)) {
      audio = this.cache.get(url)!;
    } else {
      audio = new Audio(url);
      if (cache) {
        this.cache.set(url, audio);
      }
    }
    this.player.next(audio)
  }

  preload(url: string) {
    if (!this.cache.has(url)) {
      const audio = new Audio(url);
      this.cache.set(url, audio);
    }
  }
}
