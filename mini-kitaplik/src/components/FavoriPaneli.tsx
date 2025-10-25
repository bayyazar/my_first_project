import React from 'react';
import { Kitap } from './KitapKarti';

interface FavoriPaneliProps {
  favoriler: Kitap[];
  onFavoriToggle: (id: number) => void;
}

const FavoriPaneli: React.FC<FavoriPaneliProps> = ({ favoriler, onFavoriToggle }) => {
  return (
    <div className="favori-paneli">
      <h2>Favoriler ({favoriler.length})</h2>
      <div className="favori-liste">
        {favoriler.map((kitap) => (
          <div key={kitap.id} className="favori-item">
            <span>{kitap.baslik}</span>
            <button 
              onClick={() => onFavoriToggle(kitap.id)}
              className="kaldir-button"
            >
              Kaldır
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FavoriPaneli;