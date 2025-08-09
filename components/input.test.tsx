// input.test.tsx
import { composeStories } from "@storybook/react";
import { render, screen } from "@testing-library/react-native";
import * as stories from "./input.stories";

// Every story is returned as a composed component
const { Basic } = composeStories(stories);

test("renders primary button with default args", () => {
  render(<Basic />);
  const label = screen.getByText("First Name");
  expect(label).toBeTruthy();
});
