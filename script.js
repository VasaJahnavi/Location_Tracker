// let map;
// let marker;
// let watchId;

// function startTracking() {
//     if (!navigator.geolocation) {
//         alert("Geolocation is not supported by your browser");
//         return;
//     }

//     map = L.map('map').setView([0, 0], 15);

//     L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
//         attribution: '&copy; OpenStreetMap contributors'
//     }).addTo(map);

//     watchId = navigator.geolocation.watchPosition(
//         (position) => {
//             const lat = position.coords.latitude;
//             const lng = position.coords.longitude;

//             if (!marker) {
//                 marker = L.marker([lat, lng]).addTo(map);
//             } else {
//                 marker.setLatLng([lat, lng]);
//             }

//             map.setView([lat, lng], 15);
//         },
//         (error) => {
//             alert("Error getting location");
//             console.error(error);
//         },
//         {
//             enableHighAccuracy: true,
//             maximumAge: 0,
//             timeout: 5000
//         }
//     );
// }

let map;
let marker;
let watchId;

// Initialize map
map = L.map('map').setView([20.5937, 78.9629], 5);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
attribution: '© OpenStreetMap'
}).addTo(map);

// ============================
// 📍 LIVE LOCATION
// ============================
function startTracking() {
if (!navigator.geolocation) {
alert("Geolocation not supported");
return;
}

watchId = navigator.geolocation.watchPosition(
(pos) => {
const lat = pos.coords.latitude;
const lng = pos.coords.longitude;

if (!marker) {
marker = L.marker([lat, lng]).addTo(map)
.bindPopup("You are here")
.openPopup();
} else {
marker.setLatLng([lat, lng]);
}

map.setView([lat, lng], 16);
},
(err) => alert("Location access denied"),
{ enableHighAccuracy: true }
);
}

// ============================
// 🔍 SEARCH LOCATION
// ============================
function searchLocation() {
const place = document.getElementById("searchInput").value;
if (!place) return;

fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${place}`)
.then(res => res.json())
.then(data => {
if (data.length === 0) {
alert("Location not found");
return;
}

const lat = data[0].lat;
const lon = data[0].lon;

L.marker([lat, lon]).addTo(map)
.bindPopup(place)
.openPopup();

map.setView([lat, lon], 15);
})
.catch(() => alert("Search error"));
}

// ============================
// 🧭 FOOTER ACTIONS
// ============================
function setMode(mode) {
document.querySelectorAll('.footer-item').forEach(item => {
item.classList.remove('active');
});

event.target.classList.add('active');

if (mode === 'explore') {
alert("Explore mode enabled");
}

if (mode === 'you') {
startTracking();
}


}