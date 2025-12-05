import React from 'react';
import type {Plant} from "../types";

interface Props {
  plant: Plant;
  onDelete: (id: number) => void;
}

const PlantCard: React.FC<Props> = ({ plant, onDelete }) => {
  return (
    <div className="card shadow-sm mt-3">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start">
            <div>
                <h3 className="card-title">{plant.name} <small className="text-muted fs-6">({plant.scientific})</small></h3>
                <p className="card-text text-muted">{plant.description}</p>
            </div>
            <div>
                 <button className="btn btn-outline-primary btn-sm mb-2 d-block w-100" onClick={() => alert(`Viewing details for ${plant.name}`)}>View Details</button>
                 <button className="btn btn-outline-danger btn-sm d-block w-100" onClick={() => onDelete(plant.id)}>Remove</button>
            </div>
        </div>

        <div className="mb-2">
            <span className="badge bg-secondary me-2">{plant.difficulty}</span>
            <span className="badge bg-warning text-dark">{plant.rarity}</span>
        </div>
        
        <div className="row mt-3">
            <div className="col">
                <strong>Light</strong><br />
                ☀️ {plant.light}
            </div>
            <div className="col">
                <strong>Water</strong><br />
                💧 {plant.water}
            </div>
        </div>
      </div>
    </div>
  );
};

export default PlantCard;