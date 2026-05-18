// app/page.tsx
import React from 'react';

// 1. These "Interfaces" tell TypeScript what kind of data to expect from the API
interface PokemonShort {
  name: string;
  url: string;
}

interface PokemonDisplay {
  id: number;
  name: string;
  image: string;
}

export default async function PokedexPage() {
  // 2. This is the API link. Replace this URL if your instructor gave you a specific forum link!
  const API_URL = "https://pokeapi.co/api/v2/pokemon?limit=151";
  
  let pokemonList: PokemonDisplay[] = [];

  try {
    // 3. Fetching the data directly inside the framework component
    const response = await fetch(API_URL);
    const data = await response.json();

    // 4. Transforming the raw API data into a clean list with image URLs
    pokemonList = data.results.map((pokemon: PokemonShort, index: number) => {
      const id = index + 1; // Pokémon IDs start at 1
      return {
        id,
        // Capitalizes the first letter of the name
        name: pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1),
        // Gets the official high-quality sprite image matching the ID
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
      };
    });
  } catch (error) {
    console.error("Failed to fetch Pokémon data:", error);
  }

  // 5. The structural layout (HTML/JSX) and visual styling of your Pokédex
  return (
    <div style={{ 
      padding: '2rem', 
      fontFamily: 'system-ui, sans-serif', 
      backgroundColor: '#f4f4f9', 
      minHeight: '100vh' 
    }}>
      <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ color: '#E3350D', fontSize: '3rem', margin: '0 0 0.5rem 0' }}>Pokédex</h1>
        <p style={{ color: '#666', fontSize: '1.1rem' }}>Framework & API Integration Activity</p>
      </header>

      {/* The Grid layout that displays the cards side-by-side */}
      <main style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
        gap: '1.5rem',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {pokemonList.map((pokemon) => (
          <div key={pokemon.id} style={{
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            padding: '1.5rem 1rem',
            textAlign: 'center',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            border: '1px solid #e2e8f0',
          }}>
            {/* Formats number to look like #001, #002, etc. */}
            <span style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 'bold', display: 'block' }}>
              #{String(pokemon.id).padStart(3, '0')}
            </span>
            
            <img 
              src={pokemon.image} 
              alt={pokemon.name} 
              style={{ width: '96px', height: '96px', margin: '0 auto', display: 'block' }}
            />
            
            <h3 style={{ margin: '0.5rem 0 0 0', fontSize: '1.1rem', color: '#1e293b' }}>
              {pokemon.name}
            </h3>
          </div>
        ))}
      </main>
    </div>
  );
}