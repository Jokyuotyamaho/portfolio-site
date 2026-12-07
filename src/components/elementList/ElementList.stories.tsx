import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import ElementList from "./ElementList";

const containerStyle: CSSProperties = {
  width: "800px",
  backgroundColor: "#eee",
  color: "#202420",
};

const meta = {
  title: "Common/ElementList",
  component: ElementList,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <div style={containerStyle}>
        <Story />
      </div>
    ),
  ],
  args: {
    status: "リリース済み",
    device: "スマホ",
    genre: "ボードゲーム",
    duration: "約3ヶ月",
  },
  argTypes: {},
} satisfies Meta<typeof ElementList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {};
