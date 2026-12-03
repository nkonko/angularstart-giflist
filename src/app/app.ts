import { Component, effect, inject, signal } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RouterOutlet } from '@angular/router';
import { RedditService } from './shared/data-access/reddit.service';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styles: [],
  template: ` <router-outlet /> `,
})
export class App {
  redditService = inject(RedditService);
  snackBar = inject(MatSnackBar);

  constructor() {
    // effect(() => {
    //   const error = this.redditService.error();
    //   if (error !== null) {
    //     this.snackBar.open(error, 'Dismiss', { duration: 2000 });
    //   }
    // });
  }
}
