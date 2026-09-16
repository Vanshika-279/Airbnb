
    const map = new mapboxgl.Map({
        accessToken: mapToken,
        container: 'map', // container ID
        center: listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
        zoom: 9 // starting zoom
    });

console.log(listing.geometry.coordinates);

const marker = new mapboxgl.Marker({color:'#fe424d'})
        .setLngLat(listing.geometry.coordinates)// Listing.geometry.coordinates
        .setPopup( new mapboxgl.Popup({offset: 25})
        .setHTML(`<h6>${listing.location}</h6><p>Exact Location will be provided after booking</p>`))
        .addTo(map);