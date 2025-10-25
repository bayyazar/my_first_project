import React from 'react';

interface KategoriFiltreProps {
  kategori: string;
  onKategoriChange: (kategori: string) => void;
}

const KategoriFiltre: React.FC<KategoriFiltreProps> = ({ kategori, onKategoriChange }) => {
  return (
    <select
      value={kategori}
      onChange={(e) => onKategoriChange(e.target.value)}
      className="category-select"
    >
      <option value="Tümü">Tümü</option>
      <option value="Web">Web</option>
      <option value="Tasarım">Tasarım</option>
      <option value="CS">CS</option>
    </select>
  );
};

export default KategoriFiltre;