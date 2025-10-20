mapboxgl.accessToken = 'pk.eyJ1IjoidHVpdGVucGh1b25nIiwiYSI6ImNtZ3o1dmhuaTAzMXV0Y3ByYnVlY3lkdHAifQ.jettwlNSfHy23isoKVe20Q'; // thay bằng token thật

const map = new mapboxgl.Map({
  container: 'map',
  style: 'mapbox://styles/mapbox/streets-v12',
  center: [-0.7, 52],
  zoom: 5
});

fetch(DATA_FILE)
  .then(res => res.json())
  .then(locations => {
    locations.forEach(loc => {
      const marker = new mapboxgl.Marker()
        .setLngLat(loc.coordinates)
        .addTo(map);

      marker.getElement().addEventListener('click', () => {
        map.flyTo({
          center: loc.coordinates,
          zoom: 13,
          essential: true
        });
        document.getElementById('info-title').textContent = loc.name;
        document.getElementById('info-image').src = loc.image;
        document.getElementById('info-desc').textContent = loc.description;
      });
    });
  })
  .catch(err => console.error('Không tải được dữ liệu địa điểm:', err));
