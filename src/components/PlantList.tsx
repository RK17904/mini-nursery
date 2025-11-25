// Question 4
import React from 'react';
import  type { Plant } from '../types';

interface PlantListProps {
  plants: Plant[];
  selectedId: number | null;
  onSelect: (id: number) => void;
}

const PlantList: React.FC<PlantListProps> = ({ plants, selectedId, onSelect }) => {
  return (
    <ul className="list-group">
      {plants.map((plant) => (
        <li
          key={plant.id}
          className={`list-group-item d-flex justify-content-between align-items-start ${
            selectedId === plant.id ? 'active' : ''
          }`}
          onClick={() => onSelect(plant.id)}
          style={{ cursor: 'pointer' }}
        >
          <div className="ms-2 me-auto">
            <div className="fw-bold">{plant.name}</div>
            <small>{plant.scientific}</small>
          </div>
          <span className="badge bg-secondary rounded-pill me-1">{plant.difficulty}</span>
          {plant.rarity && (
            <span className="badge bg-info text-dark rounded-pill">{plant.rarity}</span>
          )}
        </li>
      ))}
    </ul>
  );
};

export default PlantList;