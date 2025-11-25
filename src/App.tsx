// Question 7
import { useState } from 'react';
import type { Plant } from './types';
import PlantList from './components/PlantList.tsx';
import PlantCard from './components/plantCard.tsx';
import PlantForm from './components/PlantForm.tsx';

interface AppProps {
  plants: Plant[];
}

function App({ plants }: AppProps) {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  // Helper to find the full plant object based on ID
  const selectedPlant = plants.find(p => p.id === selectedId);

  return (
    <div className="container py-4">
      <header className="mb-4">
        <h1>Mini Indoor Plant Nursery</h1>
      </header>

      <div className="row">
        {/* Left Column: List */}
        <div className="col-md-4">
            <div className="mb-3">
                 <input type="text" className="form-control" placeholder="Search plants (UI-only)" disabled />
            </div>
            
          <PlantList 
            plants={plants} 
            selectedId={selectedId} 
            onSelect={setSelectedId} 
          />

          <div className="d-grid mt-3">
              <button className="btn btn-secondary" onClick={() => setSelectedId(null)}>
                  Reset Selection (UI-only)
              </button>
          </div>
        </div>

        {/* Right Column: Form and Details */}
        <div className="col-md-8">
          <PlantForm />
          {selectedPlant && <PlantCard plant={selectedPlant} />}
        </div>
      </div>
    </div>
  );
}

export default App;