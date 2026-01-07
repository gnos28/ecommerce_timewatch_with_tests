// @ts-nocheck
import notificationReducer from "./notificationReducer";

describe("notificationReducer", () => {
  const initialState = {
    isOpen: false,
    message: "",
    title: "",
  };

  it("should handle SHOW_NOTIFICATION", () => {
    const action = {
      type: "SHOW_NOTIFICATION",
      payload: { message: "Test Message", title: "Test Title" },
    };
    const newState = notificationReducer(initialState, action as any);
    expect(newState.isOpen).toBe(true);
    expect(newState.message).toBe("Test Message");
    expect(newState.title).toBe("Test Title");
  });

  it("should handle HIDE_NOTIFICATION", () => {
    const stateVisible = {
      isOpen: true,
      message: "Test Message",
      title: "Test Title",
    };
    const action = {
      type: "HIDE_NOTIFICATION",
    };
    const newState = notificationReducer(stateVisible, action as any);
    expect(newState.isOpen).toBe(false);
  });
});
