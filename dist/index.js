import * as mapboxgl from 'mapbox-gl/esm';
// import {Company} from './Company.js';
// import {User} from './User.js';
// const user = new User();
// const company = new Company();
// console.log(user);
// console.log(company);
const map = new mapboxgl.Map({
    accessToken: 'REDACTED_MAPBOX_TOKEN', // associates the map with your Mapbox account and its permissions
    container: 'map', // container ID
    center: [-71.06776, 42.35816], // starting position [lng, lat]. Note that lat must be set between -90 and 90
    zoom: 9, // starting zoom
});
