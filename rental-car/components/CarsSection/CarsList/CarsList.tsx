"use client";

import { getCars } from "@/lib/api/carsApi";
import { IData } from "@/types/cars";
import { useInfiniteQuery } from "@tanstack/react-query";
import CarItem from "./CarItem/CarItem";
import css from "./CarsList.module.css";
import Button from "@/components/Button/Button";
import Loader from "@/components/Loader/Loader";
interface CarsListProps {
  formData: IData;
}
export default function CarsList({ formData }: CarsListProps) {
  const carsQuery = useInfiniteQuery({
    queryKey: ["cars", formData],
    initialPageParam: 1,
    queryFn: ({ pageParam }) => getCars({ formData, page: pageParam }),
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.totalPages ? lastPage.page + 1 : undefined,
  });
  const cars = carsQuery.data?.pages.flatMap((page) => page.cars) ?? [];
  const getNextPage = carsQuery.fetchNextPage;
  return (
    <div className={css.carListWrapper}>
      <ul className={css.carList}>
        {cars?.map((car) => (
          <CarItem car={car} key={car.id} />
        ))}
      </ul>
      <Button
        className={css.btnLoadMore}
        textContent="Load More"
        type="button"
        handlerBtn={getNextPage}
        disabled={!carsQuery.hasNextPage || carsQuery.isFetchingNextPage}
      />{" "}
      {carsQuery.isFetching && (
        <div className={css.backdrop}>
          <Loader />
        </div>
      )}
    </div>
  );
}
