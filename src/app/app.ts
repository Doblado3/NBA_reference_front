import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TeamsPage } from './features/teams/presentation/teams-page/teams-page';

@Component({
  imports: [RouterOutlet, TeamsPage],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('nba-front');
}
