import React from 'react';

interface AramaCubuguProps {
  aramaMetni: string;
  onAramaMetniChange: (metin: string) => void;
}

const AramaCubugu: React.FC<AramaCubuguProps> = ({ aramaMetni, onAramaMetniChange }) => {
  return (
    <input
      type="text"
      placeholder="Başlık veya yazar ara..."
      value={aramaMetni}
      onChange={(e) => onAramaMetniChange(e.target.value)}
      className="search-input"
    />
  );
};

export default AramaCubugu;