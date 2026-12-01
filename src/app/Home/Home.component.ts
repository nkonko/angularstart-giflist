import { Component, inject } from '@angular/core';
import { GifListComponent } from './ui/gif-list/gif-list.component';
import { RedditService } from '../shared/data-access/reddit.service';
import { InfiniteScrollDirective } from 'ngx-infinite-scroll';

@Component({
  selector: 'app-home',
  imports: [GifListComponent, InfiniteScrollDirective],
  template: `
    <app-gif-list
      infiniteScroll
      class="grid-container"
      (scrolled)="redditService.pagination$.next(redditService.lastKnownGif())"
      [gifs]="redditService.gifs()"
    ></app-gif-list>
  `,
  styleUrl: './Home.css',
})
export default class HomeComponent {
  redditService = inject(RedditService);
}
