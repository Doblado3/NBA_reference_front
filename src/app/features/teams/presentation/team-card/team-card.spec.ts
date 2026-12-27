import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TeamCard } from './team-card';
import { TeamsCatalog } from '../../application/teams-catalog';
import { Team } from '../../domain/team';

describe('TeamCard', () => {
  let component: TeamCard;
  let fixture: ComponentFixture<TeamCard>;

  const REAL_TEAM_NAME = 'TestHawks';

  const mockTeam: Team = {
      id: 999,
      fullName: REAL_TEAM_NAME,
      abbreviation: "tT",
      conference: "East",
  }

  const fake: Pick<TeamsCatalog, 'getAll'> = {
    getAll: () => [mockTeam]
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamCard],
      providers: [{ provide: TeamsCatalog, useValue: fake },]
    }).compileComponents();

    fixture = TestBed.createComponent(TeamCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('renders fake team fullName property', () => {
    const text = fixture.nativeElement.textContent ?? '';
    expect(text).toContain(REAL_TEAM_NAME);
  });
});
