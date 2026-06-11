  
var map = L.map('map').setView([31.9, 35.2], 8);

  
var osm = L.tileLayer(
'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
{
maxZoom: 19,
attribution: '© OpenStreetMap'
});

  
var topo = L.tileLayer(
'https://tile.opentopomap.org/{z}/{x}/{y}.png',
{
maxZoom: 17
});

 
osm.addTo(map);

  
var baseMaps = {
"OpenStreetMap": osm,
"Topographic Map": topo
};


L.control.layers(baseMaps).addTo(map);

L.control.scale().addTo(map);

L.marker([31.7683, 35.2137])
.addTo(map)
.bindPopup("<b>Jerusalem</b>");
 
L.marker([31.5326, 35.0998])
.addTo(map)
.bindPopup("<b>Hebron</b>");
 
L.marker([32.2211, 35.2544])
.addTo(map)
.bindPopup("<b>Nablus</b>");
  
L.marker([31.9038, 35.2034])
.addTo(map)
.bindPopup("<b>Ramallah</b>");


L.marker([31.5017, 34.4668])
.addTo(map)
.bindPopup("<b>Gaza</b>");
 
L.marker([31.8667, 35.4500])
.addTo(map)
.bindPopup("<b>Jericho</b>");
map.locate({setView:true,maxZoom:12});

function onLocationFound(e){
    L.marker(e.latlng)
    .addTo(map)
    .bindPopup("You are here");
}

map.on('locationfound',onLocationFound);