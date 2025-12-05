import { useState, useMemo } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Banner from './components/Banner';
import PlantList from './components/PlantList';
import PlantForm from './components/PlantForm';
import PlantCard from './components/PlantCard';
import PeopleDropdown from './components/PeopleDropdown';
import type {Plant} from './types';
import {type User} from './services/UserService';

function App() {
  const [plants, setPlants] = useState<Plant[]>([
    { id: 1, name: 'Monstera Deliciosa', scientific: 'Monstera deliciosa', difficulty: 'Medium', light: 'Bright', water: 'Moderate', rarity: 'Uncommon', description: 'Known for its iconic split leaves and tropical look.' },
    { id: 2, name: 'ZZ Plant', scientific: 'Zamioculcas zamiifolia', difficulty: 'Easy', light: 'Low', water: 'Low', rarity: 'Common', description: 'Extremely hardy plant that tolerates low light.' }
  ]);
  
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [searchText, setSearchText] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("All");

  const selectedPlant = plants.find(p => p.id === selectedId);

  const handleAdd = (newPlantData: Omit<Plant, "id">) => {
    const newPlant = { ...newPlantData, id: plants.length + 1 };
    setPlants([...plants, newPlant]);
  };

  const handleDelete = (id: number) => {
    setPlants(plants.filter(p => p.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const handleUserSelect = (user: User) => {
      console.log("Selected user:", user);
  };

  const filteredPlants = useMemo(() => {
    return plants.filter(plant => {
        const matchesSearch = plant.name.toLowerCase().includes(searchText.toLowerCase());
        const matchesDifficulty = difficultyFilter === "All" || plant.difficulty === difficultyFilter;
        return matchesSearch && matchesDifficulty;
    });
  }, [plants, searchText, difficultyFilter]);

  return (
    <div className="d-flex flex-column vh-100 bg-white">
      <div className="flex-shrink-0">
        <Header />
      </div>
      
      <main className="container flex-grow-1 d-flex flex-column overflow-hidden">
        <div className="flex-shrink-0">
            <Banner />
        </div>

        <div className="row flex-grow-1 g-3 overflow-hidden pb-1">
          
          {/* --- LEFT COLUMN --- */}
          <div className="col-md-4 h-100 overflow-auto custom-scrollbar d-flex flex-column">
             
             {/* 1. Search Input */}
             <div className="mb-3">
                <input 
                    type="text" 
                    className="form-control" 
                    placeholder="Search plants..." 
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                />
             </div>

             {/* 2. Plant List (Green Cards) */}
             <div className="mb-3">
                <PlantList 
                    plants={filteredPlants} 
                    selectedId={selectedId} 
                    onSelect={(p) => setSelectedId(p.id)} 
                />
             </div>
             
             {/* 3. Select Person + Details (PeopleDropdown) */}
             <div className="mb-2">
                <PeopleDropdown onSelect={handleUserSelect} />
             </div>

             {/* 4. Difficulty Filter */}
             <div className="mb-2">
                <select 
                    className="form-select" 
                    value={difficultyFilter} 
                    onChange={(e) => setDifficultyFilter(e.target.value)}
                >
                    <option value="All">All Difficulties</option>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                </select>
             </div>

             {/* 5. Reset Filters Button */}
             <div className="mb-4">
                <button 
                    className="btn btn-secondary w-100" // w-100 makes it full width
                    onClick={() => { setSearchText(""); setDifficultyFilter("All"); }}
                >
                    Reset Filters
                </button>
             </div>

          </div>

          {/* --- RIGHT COLUMN --- */}
          <div className="col-md-8 h-100 overflow-auto custom-scrollbar pe-1">
             <PlantForm onAdd={handleAdd} />
             {selectedPlant && (
                <PlantCard plant={selectedPlant} onDelete={handleDelete} />
             )}
          </div>
        </div>
      </main>

      <div className="flex-shrink-0">
         <Footer />
      </div>
    </div>
  );
}

export default App;