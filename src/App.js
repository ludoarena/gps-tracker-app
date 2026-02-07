import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix pour les icônes Leaflet par défaut
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

// Composant pour recentrer la carte automatiquement
function ChangeView({ center, zoom }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

function App() {
  const [currentPosition, setCurrentPosition] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState(null);

  const getPosition = () => {
    if (!navigator.geolocation) {
      setError("La géolocalisation n'est pas supportée par votre navigateur");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const newCoord = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          timestamp: new Date().toLocaleString('fr-FR'),
          id: Date.now()
        };
        
        setCurrentPosition(newCoord);
        setError(null);
        
        // Ajouter au début du tableau et garder seulement les 10 dernières
        setHistory(prev => [newCoord, ...prev].slice(0, 10));
      },
      (err) => {
        setError(`Erreur: ${err.message}`);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  };

  useEffect(() => {
    // Récupérer la position initiale
    getPosition();

    // Actualiser toutes les 15 secondes
    const interval = setInterval(() => {
      getPosition();
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-indigo-900 mb-8 text-center">
          📍 Suivi GPS en temps réel
        </h1>

        {/* Affichage des coordonnées actuelles */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Position actuelle
          </h2>
          
          {error ? (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          ) : currentPosition ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between bg-indigo-50 p-4 rounded">
                <span className="font-medium text-gray-700">Latitude:</span>
                <span className="text-2xl font-bold text-indigo-600">
                  {currentPosition.latitude.toFixed(6)}°
                </span>
              </div>
              <div className="flex items-center justify-between bg-indigo-50 p-4 rounded">
                <span className="font-medium text-gray-700">Longitude:</span>
                <span className="text-2xl font-bold text-indigo-600">
                  {currentPosition.longitude.toFixed(6)}°
                </span>
              </div>
              <div className="text-center text-sm text-gray-500 mt-2">
                Dernière mise à jour: {currentPosition.timestamp}
              </div>
              <div className="text-center text-xs text-gray-400 mt-1">
                ⏱️ Actualisation automatique toutes les 15 secondes
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500">
              Chargement de la position GPS...
            </div>
          )}
        </div>

        {/* Carte OpenStreetMap */}
        {currentPosition && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Localisation sur la carte
            </h2>
            <div className="h-96 rounded-lg overflow-hidden border-2 border-gray-200">
              <MapContainer 
                center={[currentPosition.latitude, currentPosition.longitude]} 
                zoom={15} 
                style={{ height: '100%', width: '100%' }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[currentPosition.latitude, currentPosition.longitude]}>
                  <Popup>
                    <div className="text-center">
                      <strong>Position actuelle</strong><br/>
                      Lat: {currentPosition.latitude.toFixed(6)}°<br/>
                      Lng: {currentPosition.longitude.toFixed(6)}°<br/>
                      <span className="text-xs text-gray-500">{currentPosition.timestamp}</span>
                    </div>
                  </Popup>
                </Marker>
                <ChangeView center={[currentPosition.latitude, currentPosition.longitude]} zoom={15} />
              </MapContainer>
            </div>
          </div>
        )}

        {/* Historique des 10 dernières positions */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Historique des 10 dernières positions
          </h2>
          
          {history.length === 0 ? (
            <p className="text-center text-gray-500">Aucune donnée disponible</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-indigo-600 text-white">
                    <th className="px-4 py-3 text-left rounded-tl-lg">#</th>
                    <th className="px-4 py-3 text-left">Latitude</th>
                    <th className="px-4 py-3 text-left">Longitude</th>
                    <th className="px-4 py-3 text-left rounded-tr-lg">Horodatage</th>
                  </tr>
                </thead>
                <tbody>
                  {history.map((coord, index) => (
                    <tr 
                      key={coord.id}
                      className={`border-b ${
                        index % 2 === 0 ? 'bg-gray-50' : 'bg-white'
                      } hover:bg-indigo-50 transition-colors`}
                    >
                      <td className="px-4 py-3 font-medium text-gray-700">
                        {index + 1}
                      </td>
                      <td className="px-4 py-3 text-gray-600 font-mono">
                        {coord.latitude.toFixed(6)}°
                      </td>
                      <td className="px-4 py-3 text-gray-600 font-mono">
                        {coord.longitude.toFixed(6)}°
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-sm">
                        {coord.timestamp}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Note d'information */}
        <div className="mt-6 bg-blue-100 border-l-4 border-blue-500 text-blue-700 p-4 rounded">
          <p className="text-sm">
            💡 <strong>Note:</strong> Pour utiliser cette application, vous devez autoriser 
            l'accès à votre position GPS dans votre navigateur.
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
