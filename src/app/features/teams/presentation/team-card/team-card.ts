import { Component, input, output } from '@angular/core';
import { Team } from '../../domain/team';
@Component({
  imports: [],
  selector: 'app-team-card',
  styleUrl: './team-card.css',
  templateUrl: './team-card.html',
})

export class TeamCard {

  team = input.required<Team>();
  selected = output<number>();
  
}
