// app/page.tsx
import React from 'react';

interface PokemonDisplay {
  id: number;
  name: string;
  image: string;
  height: number;
  weight: number;
}

export default async function PokedexPage() {
  const API_URL = "https://pokeapi.co/api/v2/pokemon?limit=151";
  let pokemonList: PokemonDisplay[] = [];

  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    pokemonList = await Promise.all(
      data.results.map(async (pokemon: { name: string; url: string }) => {
        const detailResponse = await fetch(pokemon.url);
        const detailData = await detailResponse.json();
        
        return {
          id: detailData.id,
          name: detailData.name.charAt(0).toUpperCase() + detailData.name.slice(1),
          image: detailData.sprites.other['official-artwork'].front_default || detailData.sprites.front_default,
          height: detailData.height / 10, // Converts decimeters to meters
          weight: detailData.weight / 10, // Converts hectograms to kilograms
        };
      })
    );
  } catch (error) {
    console.error("Failed to fetch Pokémon details:", error);
  }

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

      <main style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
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
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <span style={{ color: '#94a3b8', fontSize: '0.85rem', fontWeight: 'bold', display: 'block' }}>
                #{String(pokemon.id).padStart(3, '0')}
              </span>
              
              <img 
                src={pokemon.image} 
                alt={pokemon.name} 
                style={{ width: '120px', height: '120px', margin: '0 auto', display: 'block' }}
              />
              
              <h3 style={{ margin: '0.5rem 0 0.75rem 0', fontSize: '1.2rem', color: '#1e293b' }}>
                {pokemon.name}
              </h3>
            </div>

            {/* Added Stat Badges for Height & Weight */}
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-around', 
              backgroundColor: '#f8fafc', 
              borderRadius: '8px', 
              padding: '0.5rem',
              fontSize: '0.85rem',
              color: '#475569',
              marginTop: '0.5rem'
            }}>
              <div>
                <span style={{ display: 'block', color: '#94a3b8', fontSize: '0.75rem', fontWeight: '600' }}>HEIGHT</span>
                <strong>{pokemon.height} m</strong>
              </div>
              <div style={{ width: '1px', backgroundColor: '#e2e8f0' }}></div>
              <div>
                <span style={{ display: 'block', color: '#94a3b8', fontSize: '0.75rem', fontWeight: '600' }}>WEIGHT</span>
                <strong>{pokemon.weight} kg</strong>
              </div>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}