import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TeamsPage } from './teams-page';
import { Team } from '../../domain/team';
import { TeamsCatalog } from '../../application/teams-catalog';

describe('TeamsPage', () => {
  let component: TeamsPage;
  let fixture: ComponentFixture<TeamsPage>;

   const fakeTeams: Team[] = [
    { id: 10, fullName: 'Alpha FC', abbreviation: 'aF', conference: 'East' },
    { id: 20, fullName: 'Beta United', abbreviation: 'bU', conference: 'West' },
    { id: 30, fullName: 'Gamma City', abbreviation: 'gC', conference: 'West' },
  ];

  const fakeCatalog: Pick<TeamsCatalog, 'getAll'> = {
    getAll: () => fakeTeams,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TeamsPage],
      providers: [{provide: TeamsCatalog, useValue: fakeCatalog }]
    }).compileComponents();

    fixture = TestBed.createComponent(TeamsPage);
    component = fixture.componentInstance;
    
  });

  it('shows team id when clicked', () => {
    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll('app-team-card button') as NodeListOf<HTMLButtonElement>
    expect(buttons.length).toBe(3);

    buttons[1].click();
    fixture.detectChanges();

    const selectedText = fixture.nativeElement.querySelector('[data-testid="selected-team-id"]')?.textContent;
    expect(selectedText).toEqual(' Selected team ID: 20 ');
  });

});
