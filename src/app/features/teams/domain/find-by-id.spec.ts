import { findById } from './find-by-id';
import { Team } from './team';

describe('findById', () => {

    interface MockInterface {
        readonly id: number,
        readonly name: string
    }

    type Entity = Team | MockInterface

    const mockTeam1: Team = {
        id: 999,
        fullName: 'Test Hawks',
        abbreviation: "tH",
        conference: "East",
    }

    const mockTeam2: Team = {
        id: 888,
        fullName: 'Boston Testing',
        abbreviation: "bT",
        conference: "East",
    }

    const mockObject: MockInterface = {
        id: 111,
        name: 'Mocked Name',
    }


    const teams: Team[] = [mockTeam1, mockTeam2]
    const mockedArray: MockInterface[] = [mockObject]
    const teams2: Entity[] = [mockTeam1, mockTeam2, mockObject]
    const readOnlyTeams: readonly Team[] = [mockTeam1, mockTeam2]

    it('finds an existing team', () => {
        const existing: Team | undefined = findById(teams, 888)
        expect(existing).toEqual(mockTeam2);
    });

    it('returns undefined when missing', () => {
        const existing: Team | undefined = findById(teams, 777)
        expect(existing).toEqual(undefined);
    });

    it('finds an existing generic object', () => {
        const existing: MockInterface | undefined = findById(mockedArray, 111)
        expect(existing).toEqual(mockObject);
    });

    it('find by id generics behaviour', () => {
        const existing: Entity | undefined = findById(teams2, 111)
        expect(existing).toEqual(mockObject);
    });

    it('finds an existing team in a readonly array', () => {
        const existing: Team | undefined = findById(readOnlyTeams, 888)
        expect(existing).toEqual(mockTeam2);
    });
});
