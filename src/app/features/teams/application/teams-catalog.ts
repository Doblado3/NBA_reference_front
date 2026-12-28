import { Service } from '@angular/core';
import { Team } from '../domain/team'

@Service()
export class TeamsCatalog {

    getAll(): readonly Team[] {

        return [
            {id: 1, fullName: "Test team", abbreviation: "tT", conference: "East"}
        ];
    }
}
