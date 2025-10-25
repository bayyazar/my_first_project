import React, { useState, useEffect } from 'react';
import AramaCubugu from './components/AramaCubugu';
import KategoriFiltre from './components/KategoriFiltre';
import KitapListe from './components/KitapListe';
import FavoriPaneli from './components/FavoriPaneli';
import { Kitap } from './components/KitapKarti';
import './App.css';

const baslangicKitaplari: Kitap[] = [
  { id: 1, baslik: "React'e Giriş", yazar: "D. Usta", kategori: "Web", favorideMi: false },
  { id: 2, baslik: "İleri JavaScript", yazar: "S. Kılıç", kategori: "Web", favorideMi: false },
  { id: 3, baslik: "Veri Yapıları", yazar: "A. Demir", kategori: "CS", favorideMi: false },
  { id: 4, baslik: "Algoritmalar", yazar: "E. Kaya", kategori: "CS", favorideMi: false },
  { id: 5, baslik: "UI/UX Temelleri", yazar: "N. Akın", kategori: "Tasarım", favorideMi: false },
];

const App: React.FC = () => {
  const [kitaplar, setKitaplar] = useState<Kitap[]>(() => {
    const kaydedilmisKitaplar = localStorage.getItem('kitaplar');
    return kaydedilmisKitaplar ? JSON.parse(kaydedilmisKitaplar) : baslangicKitaplari;
  });
  
  const [aramaMetni, setAramaMetni] = useState<string>(() => {
    return localStorage.getItem('aramaMetni') || '';
  });
  
  const [kategori, setKategori] = useState<string>('Tümü');

  useEffect(() => {
    localStorage.setItem('kitaplar', JSON.stringify(kitaplar));
  }, [kitaplar]);

  useEffect(() => {
    localStorage.setItem('aramaMetni', aramaMetni);
  }, [aramaMetni]);

  const handleFavoriToggle = (id: number) => {
    setKitaplar(kitaplar.map(kitap =>
      kitap.id === id ? { ...kitap, favorideMi: !kitap.favorideMi } : kitap
    ));
  };

  const filtrelenmisList = kitaplar.filter(kitap => {
    const aramaUyumu = kitap.baslik.toLowerCase().includes(aramaMetni.toLowerCase()) ||
                      kitap.yazar.toLowerCase().includes(aramaMetni.toLowerCase());
    const kategoriUyumu = kategori === 'Tümü' || kitap.kategori === kategori;
    return aramaUyumu && kategoriUyumu;
  });

  const favoriler = kitaplar.filter(kitap => kitap.favorideMi);

  return (
    <div className="App">
      <h1>Mini Kitaplık</h1>
      <div className="container">
        <div className="ana-bolum">
          <div className="ust-kisim">
            <AramaCubugu 
              aramaMetni={aramaMetni} 
              onAramaMetniChange={setAramaMetni}
            />
            <KategoriFiltre 
              kategori={kategori}
              onKategoriChange={setKategori}
            />
          </div>
          <KitapListe 
            kitaplar={filtrelenmisList}
            onFavoriToggle={handleFavoriToggle}
          />
        </div>
        <aside className="yan-panel">
          <FavoriPaneli 
            favoriler={favoriler}
            onFavoriToggle={handleFavoriToggle}
          />
        </aside>
      </div>
    </div>
  );
};

export default App;
