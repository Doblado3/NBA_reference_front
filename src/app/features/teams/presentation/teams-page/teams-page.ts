import { Component, inject, signal } from '@angular/core';
import { TeamsCatalog } from '../../application/teams-catalog';
import { TeamCard } from '../team-card/team-card';

@Component({
  imports: [TeamCard],
  selector: 'app-teams-page',
  styleUrl: './teams-page.css',
  templateUrl: './teams-page.html',
})

export class TeamsPage {

  private readonly catalog: TeamsCatalog = inject(TeamsCatalog);

  protected readonly teams = this.catalog.getAll();
  protected readonly selectedTeamId = signal<number | undefined>(undefined);

  protected onTeamSelected(teamId: number): void {
    this.selectedTeamId.set(teamId)
  }
  
}