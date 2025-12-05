import { useState } from "react";
import  type {Plant} from "../types";

interface Props {
  onAdd: (plant: Omit<Plant, "id">) => void;
}

const PlantForm: React.FC<Props> = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    name: "",
    scientific: "",
    difficulty: "Easy",
    light: "Medium",
    water: "Moderate",
    rarity: "Common",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;

    onAdd(formData);

    // Reset Form
    setFormData({
      name: "",
      scientific: "",
      difficulty: "Easy",
      light: "Medium",
      water: "Moderate",
      rarity: "Common",
      description: "",
    });
  };

  return (
    <div className="card p-3 mb-4 shadow-sm">
      <h5>Add New Plant</h5>
      <form onSubmit={handleSubmit}>
        <div className="row g-2 mb-2">
          <div className="col-md-8">
            <input type="text" className="form-control" placeholder="Plant name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="col-md-4">
             <input type="text" className="form-control" placeholder="Scientific name" value={formData.scientific} onChange={(e) => setFormData({...formData, scientific: e.target.value})} />
          </div>
        </div>

        <div className="row g-2 mb-2">
            <div className="col-md-4">
                <select className="form-select" value={formData.difficulty} onChange={(e) => setFormData({...formData, difficulty: e.target.value})}>
                    <option>Easy</option><option>Medium</option><option>Hard</option>
                </select>
            </div>
            <div className="col-md-4">
                <select className="form-select" value={formData.light} onChange={(e) => setFormData({...formData, light: e.target.value})}>
                    <option>Low</option><option>Medium</option><option>Bright</option>
                </select>
            </div>
            <div className="col-md-4">
                <select className="form-select" value={formData.water} onChange={(e) => setFormData({...formData, water: e.target.value})}>
                    <option>Low</option><option>Moderate</option><option>Frequent</option>
                </select>
            </div>
        </div>

        <div className="mb-2">
            <select className="form-select" value={formData.rarity} onChange={(e) => setFormData({...formData, rarity: e.target.value})}>
                <option>Common</option><option>Uncommon</option><option>Rare</option>
            </select>
        </div>

        <div className="mb-3">
            <textarea className="form-control" placeholder="Short description" rows={2} value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})}></textarea>
        </div>

        <button type="submit" className="btn btn-primary me-2">Add Plant</button>
        <button type="button" className="btn btn-outline-secondary" onClick={() => setFormData({ ...formData, name: "" })}>Clear</button>
      </form>
    </div>
  );
};

export default PlantForm;