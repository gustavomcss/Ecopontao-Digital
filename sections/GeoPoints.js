// Import React
import { StyleSheet, View, Text } from 'react-native';

// Import Libraries
import { WebView } from 'react-native-webview';

export default function About() {
    const ecoPoints = [
        {
            name: "Coopercicla",
            adress: "Av. Dep. Daniel de Freitas Barros, 1200 - Ipiranga, Ituiutaba/MG",
            materials: ["Vidro", "Plástico", "Papel", "Metal", "Lixos Eletrônicos"],
            lat: -18.959936357702016, lng: -49.456319054155884
        },
        {
            name: "1° Ecoponto de Ituiutaba",
            adress: "R. Machado de Assis c/ Av. Belarmino Vilela Junqueira, S/N - Novo Tempo II, Ituiutaba/MG",
            materials: ["Vidro", "Plástico", "Papel", "Metal", "Móveis", "Entulho de Construção Civil", "Poda de Árvores"],
            lat: -19.00874692412345, lng: -49.48266704802263
        },
        {
            name: "Ponto de Entrega Voluntária - PEV",
            adress: "Prefeitura Municipal de Ituiutaba | Praça Cônego Ângelo, S/N - Centro, Ituiutaba/MG",
            materials: ["Vidro", "Plástico", "Papel", "Metal"],
            lat: -18.97017065404657, lng: -49.46399215226653
        },
        {
            name: "Ponto de Entrega Voluntária - PEV",
            adress: "CRAS Ipiranga | R. José Jacobe Yunes, 68 - Ipiranga, Ituiutaba/MG",
            materials: ["Vidro", "Plástico", "Papel", "Metal"],
            lat: -18.95998883565335, lng: -49.45565179082773
        },
        {
            name: "Ponto de Entrega Voluntária - PEV",
            adress: "CRAS Buritis | R. Aranãs, 236 - Residencial Buritis, Ituiutaba/MG",
            materials: ["Vidro", "Plástico", "Papel", "Metal"],
            lat: -18.978536269579912, lng: -49.437127233066484
        },
        {
            name: "Ponto de Entrega Voluntária - PEV",
            adress: "CRAS Brasil | R. Uruguai, 1468 - Brasil, Ituiutaba/MG",
            materials: ["Vidro", "Plástico", "Papel", "Metal"],
            lat: -18.991646641325147, lng: -49.445858833277214
        },
        {
            name: "Ponto de Entrega Voluntária - PEV",
            adress: "CRAS Natal | R. Segunda, 990 - Centro, Ituiutaba/MG",
            materials: ["Vidro", "Plástico", "Papel", "Metal"],
            lat: -18.992641217879036, lng: -49.472143030981385
        },
        {
            name: "Ponto de Entrega Voluntária - PEV",
            adress: "CRAS Pirapitinga | R. Prata, 535 - Pirapitinga, Ituiutaba/MG",
            materials: ["Vidro", "Plástico", "Papel", "Metal"],
            lat: -18.984578527112642, lng: -49.47926920029213
        },
        {
            name: "Ponto de Entrega Voluntária - PEV",
            adress: "CRAS Alvorada | R. dos Mógnos, 404 - Alvorada, Ituiutaba/MG",
            materials: ["Vidro", "Plástico", "Papel", "Metal"],
            lat: -18.969263029925333, lng: -49.48502119015281
        },
        {
            name: "Rodoviária de Ituiutaba",
            adress: "R. 36, 1386 - Centro, Ituiutaba/MG",
            materials: ["Lixos Eletrônicos", "Remédios Vencidos"],
            lat: -18.97423842589348, lng: -49.45523526950943
        },
    ];

    const leafletHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
            <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
            <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
            <style>
                body { margin: 0; padding: 0; font-family: sans-serif; }
                #map { height: 100vh; width: 100%; }

                /* Popup Styles */
                .popup-content { max-width: 192px; }
                .popup-content b { color: #006432; font-size: 16px; }
                .popup-content p { color: #000000; font-size: 12px; margin: 8px 0px; }
                .popup-content ul { font-size: 12px; padding-left: 24px; margin: 4px 0px; }

                /* Control - Reset View */
                .lucide-btn {
                    background-color: white;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    width: 32px;
                    height: 32px;
                    border-radius: 4px;
                    border: 2px solid rgba(0,0,0,0.35);
                    cursor: pointer;
                }
                .lucide-btn:active {
                    background-color: #f4f4f4;
                }
            </style>
        </head>
        <body>
            <div id="map"></div>
            <script>
                /* Initialize Map */
                var map = L.map('map', { zoomControl: false }).setView([-18.980, -49.462], 13);

                L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
                    attribution: '© OpenStreetMap Contributors',
                }).addTo(map);

                /* Control - Reset View */
                var resetViewControl = L.Control.extend({
                    options: { position: 'topleft' },
                    onAdd: function(map) {
                        var container = L.DomUtil.create('div', 'lucide-btn');
                        
                        container.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-rotate-ccw-icon lucide-rotate-ccw"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>';
                        
                        L.DomEvent.disableClickPropagation(container);

                        container.onclick = function() {
                            map.setView([-18.980, -49.462], 13);
                        };
                        
                        return container;
                    }
                });
                map.addControl(new resetViewControl());

                /* Custom Marker */
                var svgIcon = 'data:image/svg+xml;utf8,' +
                              '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" width="30" height="40">' +
                              '<path fill="%23006432" d="M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0z"/>' +
                              '<circle cx="192" cy="192" r="64" fill="white" opacity="0.5"/>' +
                              '</svg>';

                var greenIcon = new L.Icon({
                    iconUrl: svgIcon,
                    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
                    iconSize: [30, 40],
                    iconAnchor: [15, 40],
                    popupAnchor: [0, -40],
                    shadowSize: [41, 41]
                });

                /* EcoPoints Data */
                var locations = ${JSON.stringify(ecoPoints)};

                locations.forEach(point => {
                    var materialsList = point.materials.map(m => '<li>' + m + '</li>').join('');
                    
                    var popupContent = '<div class="popup-content">' + 
                                       '<b>' + point.name + '</b>' +
                                       '<p>' + point.adress + '</p>' +
                                       '<strong>Recebe:</strong>' +
                                       '<ul>' + materialsList + '</ul>' +
                                       '</div>';

                    L.marker([point.lat, point.lng], { icon: greenIcon }).addTo(map)
                        .bindPopup(popupContent);
                });
            </script> 
        </body>
        </html>
    `;

    return (
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Localização dos Ecopontos</Text>

            <View style={styles.mapContainer}>
                <WebView
                    style={{ flex: 1 }}
                    originWhitelist={['*']}
                    source={{ html: leafletHTML }}
                    nestedScrollEnabled={true}
                />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    section: {
        gap: 32,
        paddingVertical: 32,
    },

    sectionTitle: {
        color: '#006432',
        fontWeight: 'bold',
        fontSize: 20,
        textAlign: 'center',
        lineHeight: 22,
    },

    mapContainer: {
        height: 480,
    },
});