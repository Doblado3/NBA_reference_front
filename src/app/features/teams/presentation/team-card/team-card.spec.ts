import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TeamCard } from './team-card';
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

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamCard],
    }).compileComponents();

    fixture = TestBed.createComponent(TeamCard);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('team', mockTeam)
    await fixture.whenStable();
  });

  it('renders team fullName property', () => {
    const text = fixture.nativeElement.textContent ?? '';
    expect(text).toContain(REAL_TEAM_NAME);
  });

  it('emits the team id when the button is clicked', () => {
    const emittedIds: number[] = []
    fixture.componentInstance.selected.subscribe((id: number) => emittedIds.push(id));

    const button: HTMLButtonElement | undefined = fixture.nativeElement.querySelector('button');
    expect(button).not.toBeNull();
    button!.click();

    expect(emittedIds).toEqual([mockTeam.id]);
  });
});
