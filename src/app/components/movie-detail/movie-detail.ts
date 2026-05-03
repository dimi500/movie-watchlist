import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MovieService } from '../../services/movie';
import { ReviewService } from '../../services/review';
import { AuthService } from '../../services/auth';
import { SocketService } from '../../services/socket';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-movie-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './movie-detail.html',
  styleUrls: ['./movie-detail.css']
})
export class MovieDetailComponent implements OnInit {
  movie: any = {};
  reviews: any[] = [];
  isLoggedIn = false;
  newReview = { comment: '', rating: '' };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private movieService: MovieService,
    private reviewService: ReviewService,
    private authService: AuthService,
    private socketService: SocketService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.movieService.getMovie(id).subscribe({
      next: (data: any) => this.movie = data,
      error: (err: any) => console.error(err)
    });
    this.loadReviews(id);
    this.authService.isLoggedIn().subscribe((status: boolean) => {
      this.isLoggedIn = status;
    });
    this.socketService.listen('review:created').subscribe((review: any) => {
      if (review.movie === id) {
        this.reviews.push(review);
      }
    });
  }

  loadReviews(movieId: string): void {
    this.reviewService.getReviews(movieId).subscribe({
      next: (data: any) => this.reviews = data,
      error: (err: any) => console.error(err)
    });
  }

  submitReview(): void {
    const id = this.route.snapshot.params['id'];
    this.reviewService.createReview({ ...this.newReview, movie: id }).subscribe({
      next: () => {
        this.newReview = { comment: '', rating: '' };
        this.loadReviews(id);
      },
      error: (err: any) => console.error(err)
    });
  }

  deleteReview(reviewId: string): void {
    const id = this.route.snapshot.params['id'];
    this.reviewService.deleteReview(reviewId).subscribe({
      next: () => this.loadReviews(id),
      error: (err: any) => console.error(err)
    });
  }
}