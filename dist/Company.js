import { faker } from '@faker-js/faker';
export class Company {
    companyName;
    catchPhrase;
    location;
    constructor() {
        this.companyName = faker.company.name();
        this.catchPhrase = faker.company.catchPhrase();
        this.location = {
            lat: faker.location.latitude(),
            lng: faker.location.longitude(),
        };
    }
}
