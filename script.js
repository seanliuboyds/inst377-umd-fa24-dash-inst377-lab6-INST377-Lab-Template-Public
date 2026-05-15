function getRandomInRange(from, to, fixed) {
    return (Math.random() * (to - from) + from).toFixed(fixed) * 1;
}

const map = L.map('map').setView([32.5, -95], 5);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

const markersInfo = document.getElementById('markers-info');

for (let i = 1; i <= 3; i++) {
    const latitude = getRandomInRange(30, 35, 3);
    const longitude = getRandomInRange(-90, -100, 3);
    
    const marker = L.marker([latitude, longitude]).addTo(map);

    const markerDiv = document.createElement('div');
    markerDiv.id = `marker-${i}`;
    markerDiv.innerHTML = `<h3>Marker ${i} (Latitude: ${latitude}, Longitude: ${longitude})</h3><p id="locality-${i}">Locality: Loading...</p>`;
    markersInfo.appendChild(markerDiv);

    fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`)
        .then(response => response.json())
        .then(data => {
            document.getElementById(`locality-${i}`).innerText = `Locality: ${data.locality || data.city || data.principalSubdivision}`;
        });
}