import React from 'react';
import { Kitap } from './KitapKarti';
import KitapKarti from './KitapKarti';

interface KitapListeProps {
  kitaplar: Kitap[];
  onFavoriToggle: (id: number) => void;
}

const KitapListe: React.FC<KitapListeProps> = ({ kitaplar, onFavoriToggle }) => {
  return (
    <div className="kitap-liste">
      {kitaplar.map((kitap) => (
        <KitapKarti 
          key={kitap.id}
          kitap={kitap}
          onFavoriToggle={onFavoriToggle}
        />
      ))}
    </div>
  );
};

export default KitapListe;