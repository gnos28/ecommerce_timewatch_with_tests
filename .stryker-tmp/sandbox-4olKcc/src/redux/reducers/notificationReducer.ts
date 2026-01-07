// @ts-nocheck
import { Action, NotificationState } from "../../types";

const INITIAL_STATE: NotificationState = {
  isOpen: false,
  message: "",
  title: "",
};

const notificationReducer = (state: NotificationState = INITIAL_STATE, action: Action): NotificationState => {
  switch (action.type) {
    case "SHOW_NOTIFICATION":
      return {
        isOpen: true,
        message: action.payload.message,
        title: action.payload.title || "Success!",
      };
    case "HIDE_NOTIFICATION":
      return {
        ...state,
        isOpen: false,
      };
    default:
      return state;
  }
};

export default notificationReducer;
