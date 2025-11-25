// Question 3
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import 'bootstrap/dist/css/bootstrap.min.css' // Import Bootstrap CSS
import './index.css'
import type { Plant } from './types'

// Sample Data matching the screenshot
const samplePlants: Plant[] = [
  {
    id: 1,
    name: 'Pilea peperomioides',
    scientific: 'Pilea peperomioides',
    difficulty: 'Easy',
    light: 'Bright',
    water: 'Moderate',
    rarity: 'Uncommon',
    description: 'Coin-shaped leaves, easy to propagate; prefers bright, indirect light.'
  },
  {
    id: 2,
    name: 'String of Hearts',
    scientific: 'Ceropegia woodii',
    difficulty: 'Medium',
    light: 'Bright',
    water: 'Low',
    rarity: 'Rare',
    description: 'Trailing succulent with heart-shaped leaves.'
  },
  {
    id: 3,
    name: 'ZZ Plant',
    scientific: 'Zamioculcas zamiifolia',
    difficulty: 'Easy',
    light: 'Low',
    water: 'Low',
    rarity: 'Common',
    description: 'Extremely hardy plant that tolerates low light and neglect.'
  }
];

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App plants={samplePlants} />
  </React.StrictMode>,
)