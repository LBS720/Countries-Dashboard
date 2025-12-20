/** @format */

import { useEffect, useRef } from "react";
import { useNotification } from "../hooks/useNotification";
import { NotificationType } from "../components/NotificationType";
import { useNetworkStatus } from "../hooks/useNetworkStatus";
import { countriesStore } from "../store/countriesStore";
import { countriesViewStore } from "../store/countriesViewStore";
import { SortByName } from "../enums/SortByName";
import { NOTIFICATION_MESSAGES } from "./notificationMessages";
import { SortByPopulation } from "../enums/SortByPopulation";

export function useDashboardNotifications() {
  const { showNotification } = useNotification();

  const loadingNotified = useRef(false);
  useEffect(() => {
    if (!countriesStore.countries.length && !loadingNotified.current) {
      loadingNotified.current = true;
      countriesStore
        .loadCountries()
        .then(() => {
          if (countriesStore.countries.length) {
            showNotification(
              NOTIFICATION_MESSAGES.COUNTRIES_LOADED,
              NotificationType.Success
            );
          }
        })
        .catch(() => {
          showNotification(
            NOTIFICATION_MESSAGES.COUNTRIES_LOAD_FAILED,
            NotificationType.Error
          );
        });
    }
    if (countriesStore.countries.length) {
      loadingNotified.current = false;
    }
  }, [showNotification]);

  useNetworkStatus((online) => {
    if (!online) {
      showNotification(NOTIFICATION_MESSAGES.OFFLINE, NotificationType.Warning);
    } else {
      showNotification(NOTIFICATION_MESSAGES.ONLINE, NotificationType.Success);
    }
  });

  const handleSortByName = (value: string) => {
    countriesViewStore.setSortByName(value as SortByName);
    if (value === SortByName.Asc)
      showNotification(
        NOTIFICATION_MESSAGES.SORTED_NAME_ASC,
        NotificationType.Info
      );
    else if (value === SortByName.Desc)
      showNotification(
        NOTIFICATION_MESSAGES.SORTED_NAME_DESC,
        NotificationType.Info
      );
    else
      showNotification(
        NOTIFICATION_MESSAGES.SORTED_NAME_CLEARED,
        NotificationType.Info
      );
  };
  const handleSortByPopulation = (value: string) => {
    countriesViewStore.setSortByPopulation(value as SortByPopulation);
    if (value === SortByPopulation.Asc)
      showNotification(
        NOTIFICATION_MESSAGES.SORTED_POP_ASC,
        NotificationType.Info
      );
    else if (value === SortByPopulation.Desc)
      showNotification(
        NOTIFICATION_MESSAGES.SORTED_POP_DESC,
        NotificationType.Info
      );
    else
      showNotification(
        NOTIFICATION_MESSAGES.SORTED_POP_CLEARED,
        NotificationType.Info
      );
  };

  useEffect(() => {
    if (countriesViewStore.searchQuery) {
      showNotification(
        NOTIFICATION_MESSAGES.SEARCH_RESULTS(countriesViewStore.searchQuery),
        NotificationType.Info
      );
      showNotification(
        NOTIFICATION_MESSAGES.SEARCH_COUNT(
          countriesViewStore.filteredCountries.length
        ),
        NotificationType.Info
      );
    }
  }, [showNotification]);

  return { handleSortByName, handleSortByPopulation };
}
