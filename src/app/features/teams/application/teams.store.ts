import { Service } from '@angular/core';
import { Team } from '../domain/team';

export type ConferenceFilter = 'East' | 'West' | 'All';

@Service()
export class TeamsStore {
  // TODO (Lesson 1): add the writable signals `teams` and `conference`,
  // the computed `visibleTeams`, and the methods `setConference` and `addTeams`.
  // Make the tests in teams.store.spec.ts pass.
  setConference(_c: ConferenceFilter): void {
    throw new Error('not implemented');
  }

  addTeams(_more: Team[]): void {
    throw new Error('not implemented');
  }
}
