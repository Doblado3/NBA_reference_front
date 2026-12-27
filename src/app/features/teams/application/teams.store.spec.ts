import { TestBed } from '@angular/core/testing';
import { Team } from '../domain/team';
import { TeamsStore } from './teams.store';

const bos: Team = { id: 1, fullName: 'Boston Celtics', abbreviation: 'BOS', conference: 'East' };
const lal: Team = { id: 2, fullName: 'Los Angeles Lakers', abbreviation: 'LAL', conference: 'West' };

describe('TeamsStore', () => {
  let store: TeamsStore;

  beforeEach(() => {
    store = TestBed.inject(TeamsStore);
    store.addTeams([bos, lal]);
  });

  it('shows every team by default', () => {
    expect(store.visibleTeams()).toEqual([bos, lal]);
  });

  it('shows only the selected conference', () => {
    store.setConference('West');
    expect(store.visibleTeams()).toEqual([lal]);
  });

  it('appends teams without losing the existing ones', () => {
    const mia: Team = { id: 3, fullName: 'Miami Heat', abbreviation: 'MIA', conference: 'East' };
    store.addTeams([mia]);
    expect(store.teams()).toEqual([bos, lal, mia]);
  });
});
