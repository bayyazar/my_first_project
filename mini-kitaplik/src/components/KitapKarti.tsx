import React from 'react';

interface Kitap {
  id: number;
  baslik: string;
  yazar: string;
  kategori: string;
  favorideMi: boolean;
}

interface KitapKartiProps {
  kitap: Kitap;
  onFavoriToggle: (id: number) => void;
}

const KitapKarti: React.FC<KitapKartiProps> = ({ kitap, onFavoriToggle }) => {
  const { baslik, yazar, kategori, id, favorideMi } = kitap;

  return (
    <div className="kitap-karti">
      <h3>{baslik}</h3>
      <p>{yazar} · {kategori}</p>
      <button 
        onClick={() => onFavoriToggle(id)}
        className={`favori-button ${favorideMi ? 'favoride' : ''}`}
      >
        {favorideMi ? '⭐ Favoride' : '☆ Favori Ekle'}
      </button>
    </div>
  );
};

export default KitapKarti;
export type { Kitap };