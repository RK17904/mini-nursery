import React from 'react';
import type {Plant} from "../types";

interface Props {
  plants: Plant[];
  selectedId: number | null;
  onSelect: (plant: Plant) => void;
}

const PlantList: React.FC<Props> = ({ plants, selectedId, onSelect }) => {
  if (plants.length === 0) return <p>No plants found.</p>;

  return (
    <ul className="list-group shadow-sm">
      {plants.map((plant) => (
        <li
          key={plant.id}
          className={`list-group-item d-flex justify-content-between align-items-start ${
            selectedId === plant.id ? "active" : ""
          }`}
          onClick={() => onSelect(plant)}
          style={{ cursor: "pointer" }}
        >
          <div className="ms-2 me-auto">
            <div className="fw-bold">{plant.name}</div>
            <small>{plant.scientific}</small>
          </div>
          <span className={`badge ${selectedId === plant.id ? "bg-light text-dark" : "bg-success"}`}>
             {plant.difficulty}
          </span>
          <span className="badge bg-info text-dark ms-1">{plant.rarity}</span>
        </li>
      ))}
    </ul>
  );
};

export default PlantList;