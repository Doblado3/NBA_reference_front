import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TeamCard } from './features/teams/presentation/team-card/team-card';

@Component({
  imports: [RouterOutlet, TeamCard],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('nba-front');
}
