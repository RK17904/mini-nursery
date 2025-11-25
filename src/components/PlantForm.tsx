// Question 6
import React from 'react';

const PlantForm: React.FC = () => {
  return (
    <div className="card p-3 mb-4 bg-light">
      <h5>Add New Plant (UI-only)</h5>
      <div className="row g-3">
        <div className="col-md-6">
          <input type="text" className="form-control" placeholder="Plant name" disabled />
        </div>
        <div className="col-md-6">
          <input type="text" className="form-control" placeholder="Scientific name" disabled />
        </div>
        
        <div className="col-md-4">
          <select className="form-select" disabled defaultValue="">
            <option value="">Difficulty</option>
            <option>Easy</option>
            <option>Medium</option>
          </select>
        </div>
        <div className="col-md-4">
            <select className="form-select" disabled defaultValue="">
            <option value="">Light</option>
          </select>
        </div>
        <div className="col-md-4">
            <select className="form-select" disabled defaultValue="">
            <option value="">Water</option>
          </select>
        </div>

        <div className="col-12">
          <textarea className="form-control" placeholder="Short description" rows={2} disabled></textarea>
        </div>
        
        <div className="col-12">
          <button type="button" className="btn btn-primary me-2" disabled>Add Plant</button>
          <button type="button" className="btn btn-outline-secondary" disabled>Clear</button>
        </div>
      </div>
    </div>
  );
};

export default PlantForm;