import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { gameWorks } from "../../data/portfolio";
import GameWork from "./GameWork";

const containerStyle: CSSProperties = {
  width: "800px",
  backgroundColor: "#eee",
  color: "#202420",
};

const meta = {
  title: "Common/GameWork",
  component: GameWork,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <div style={containerStyle}>
        <Story />
      </div>
    ),
  ],
  args: { work: gameWorks[0] },
  argTypes: {},
} satisfies Meta<typeof GameWork>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {};
