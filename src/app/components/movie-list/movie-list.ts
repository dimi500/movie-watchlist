import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MovieService } from '../../services/movie';
import { AuthService } from '../../services/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './movie-list.html',
  styleUrls: ['./movie-list.css']
})
export class MovieListComponent implements OnInit {
  movies: any[] = [];
  isLoggedIn = false;

  constructor(
    private movieService: MovieService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadMovies();
    this.authService.isLoggedIn().subscribe((status: boolean) => {
      this.isLoggedIn = status;
    });
  }

  loadMovies(): void {
    this.movieService.getMovies().subscribe({
      next: (data: any) => this.movies = data,
      error: (err: any) => console.error(err)
    });
  }

  deleteMovie(id: string): void {
    this.movieService.deleteMovie(id).subscribe({
      next: () => this.loadMovies(),
      error: (err: any) => console.error(err)
    });
  }
}