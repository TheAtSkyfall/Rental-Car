import { ICars } from "@/types/cars";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface FavoritesStore {
  favoriteCars: ICars[];
  toggleFavorite: (car: ICars) => void;
  isFavorite: (carId: string) => boolean;
}

export const useFavoritesStore = create<FavoritesStore>()(
  persist(
    (set, get) => ({
      favoriteCars: [],
      isFavorite: (carId) =>
        get().favoriteCars.some((item) => item.id === carId),
      toggleFavorite: (car) =>
        set((state) => {
          const isFavorite = state.favoriteCars.some(
            (item) => item.id === car.id,
          );

          return {
            favoriteCars: isFavorite
              ? state.favoriteCars.filter((item) => item.id !== car.id)
              : [...state.favoriteCars, car],
          };
        }),
    }),
    { name: "rental-car-favorite" },
  ),
);
