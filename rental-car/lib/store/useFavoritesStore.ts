import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoritesStore {
  favoriteCarsIds: string[];
  toggleFavorite: (carId: string) => void;
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set) => ({
      favoriteCarsIds: [],
      toggleFavorite: (carId: string) =>
        set((state) => ({
          favoriteCarsIds: state.favoriteCarsIds.includes(carId)
            ? state.favoriteCarsIds.filter((id) => id !== carId)
            : [...state.favoriteCarsIds, carId],
        })),
    }),
    { name: "rental-car-favorite" },
  ),
);
