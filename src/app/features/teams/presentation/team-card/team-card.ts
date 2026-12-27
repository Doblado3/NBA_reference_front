import { Component, inject } from '@angular/core';
import { TeamsCatalog } from '../../application/teams-catalog';

@Component({
  imports: [],
  selector: 'app-team-card',
  styleUrl: './team-card.css',
  templateUrl: './team-card.html',
})
export class TeamCard {

  private teamsCatalog = inject(TeamsCatalog)

  teams = this.teamsCatalog.getAll()
  teamFullName = this.teams[0].fullName
  
}
