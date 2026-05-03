import { Component, OnInit } from '@angular/core';
import { SocketService } from '../../services/socket';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-live-feed',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './live-feed.html',
  styleUrls: ['./live-feed.css']
})
export class LiveFeedComponent implements OnInit {
  events: string[] = [];

  constructor(private socketService: SocketService) {}

  ngOnInit(): void {
    this.socketService.listen('movie:added').subscribe((movie: any) => {
      this.events.unshift(`🎬 New movie added: ${movie.title}`);
    });

    this.socketService.listen('review:created').subscribe((review: any) => {
      this.events.unshift(`⭐ New review posted: ${review.comment}`);
    });
  }
}