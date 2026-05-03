import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MovieService } from '../../services/movie';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movie-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './movie-form.html',
  styleUrls: ['./movie-form.css']
})
export class MovieFormComponent implements OnInit {
  movie = {
    title: '',
    description: '',
    genre: '',
    releaseYear: '',
    posterUrl: '',
    rating: ''
  };
  isEdit = false;
  movieId = '';

  constructor(
    private movieService: MovieService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.movieId = this.route.snapshot.params['id'];
    if (this.movieId) {
      this.isEdit = true;
      this.movieService.getMovie(this.movieId).subscribe({
        next: (data: any) => this.movie = data,
        error: (err: any) => console.error(err)
      });
    }
  }

  onSubmit(): void {
    if (this.isEdit) {
      this.movieService.updateMovie(this.movieId, this.movie).subscribe({
        next: () => this.router.navigate(['/movies']),
        error: (err: any) => console.error(err)
      });
    } else {
      this.movieService.createMovie(this.movie).subscribe({
        next: () => this.router.navigate(['/movies']),
        error: (err: any) => console.error(err)
      });
    }
  }
}