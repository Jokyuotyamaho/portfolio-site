import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import Title from "./Title";

const containerStyle: CSSProperties = {
  width: "800px",
  backgroundColor: "#eee",
};

const meta = {
  title: "Common/Title",
  component: Title,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <div style={containerStyle}>
        <Story />
      </div>
    ),
  ],
  args: {},
  argTypes: {},
} satisfies Meta<typeof Title>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {};
