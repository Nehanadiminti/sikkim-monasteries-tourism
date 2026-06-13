import { createContext, useContext, useState, useEffect } from 'react';
import { favouritesAPI } from '../api';
import { useAuth } from './AuthContext';

const FavouritesContext = createContext(null);

export function FavouritesProvider({ children }) {
  const { user } = useAuth();
  const [favourites, setFavourites] = useState([]);   // array of monastery ids

  useEffect(() => {
    if (user) {
      favouritesAPI.get()
        .then(r => setFavourites(r.data.map(m => m.id)))
        .catch(() => {});
    } else {
      setFavourites([]);
    }
  }, [user]);

  const toggle = async (id) => {
    if (!user) return;
    if (favourites.includes(id)) {
      await favouritesAPI.remove(id);
      setFavourites(prev => prev.filter(f => f !== id));
    } else {
      await favouritesAPI.add(id);
      setFavourites(prev => [...prev, id]);
    }
  };

  const isFavourite = (id) => favourites.includes(id);

  return (
    <FavouritesContext.Provider value={{ favourites, toggle, isFavourite }}>
      {children}
    </FavouritesContext.Provider>
  );
}

export const useFavourites = () => useContext(FavouritesContext);
