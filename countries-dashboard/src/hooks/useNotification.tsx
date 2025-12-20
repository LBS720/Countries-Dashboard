/** @format */

import { Store } from "react-notifications-component";
import { NotificationType } from "../components/NotificationType";

export function useNotification() {
  const showNotification = (message: string, type: NotificationType) => {
    Store.addNotification({
      title: type.charAt(0).toUpperCase() + type.slice(1),
      message,
      type: type,
      insert: "bottom",
      container: "bottom-right",
      animationIn: ["animate__animated", "animate__slideInRight"],
      animationOut: ["animate__animated", "animate__slideOutRight"],
      dismiss: {
        duration: 10000,
        onScreen: true,
        pauseOnHover: true,
        showIcon: true,
      },
    });
  };
  return { showNotification };
}
