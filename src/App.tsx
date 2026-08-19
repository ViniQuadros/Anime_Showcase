import { useState } from 'react';
import './css/App.css'

//Images
import aotImg from './assets/AOT.jpg';
import dsImg from './assets/DS.jpg'
import cmImg from './assets/CM.jpg'
import opImg from './assets/OP.jpg'

interface Anime {
  id: number;
  name: string;
  image: string;
}

const animes: Anime[] = [
  {
    id: 1,
    name: "Attack On Titan",
    image: aotImg
  },
  {
    id: 2,
    name: "Demon Slayer",
    image: dsImg
  },
  {
    id: 3,
    name: "Chainsaw Man",
    image: cmImg
  },
  {
    id: 4,
    name: "One Piece",
    image: opImg
  }
]

function App() {
  const [selectedAnime, setSelectedAnime] = useState<Anime | null>(null);

  return (
    <>
      <h1 id='pageTitle'>Anime Showcase</h1>

      <div id='animes'>
        <ul>
          {animes.map((anime) => (
            <li className='anime'
              key={anime.id}
              onMouseEnter={() => setSelectedAnime(anime)}
              onMouseLeave={() => setSelectedAnime(null)}>
              {anime.name}
            </li>
          ))}
        </ul>

        {selectedAnime && (
          <img
            className='animeImg'
            src={selectedAnime.image}
            alt={selectedAnime.name}>
          </img>
        )}

      </div>
    </>
  );
}

export default App