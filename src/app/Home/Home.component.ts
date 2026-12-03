import { Component, inject } from '@angular/core';
import { GifListComponent } from './ui/gif-list/gif-list.component';
import { RedditService } from '../shared/data-access/reddit.service';
import { InfiniteScrollDirective } from 'ngx-infinite-scroll';
import { SearchBarComponent } from './ui/search-bar/search-bar.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-home',
  imports: [
    GifListComponent,
    InfiniteScrollDirective,
    SearchBarComponent,
    MatProgressSpinnerModule,
  ],
  template: `
    <app-search-bar [subredditFormControl]="redditService.subredditFormControl"></app-search-bar>

    <app-gif-list
      [gifs]="redditService.gifs()"
      infiniteScroll
      (scrolled)="
        redditService.paginatedAfter.set(redditService.gifsLoaded.value()?.paginateAfter ?? null)
      "
      class="grid-container"
    />

    @if (redditService.gifsLoaded.isLoading()) {
      <mat-progress-spinner mode="indeterminate" diameter="50" />
    }
  `,
  styleUrl: './Home.css',
})
export default class HomeComponent {
  redditService = inject(RedditService);
}
