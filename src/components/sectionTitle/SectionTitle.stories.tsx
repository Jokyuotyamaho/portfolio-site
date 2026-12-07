import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import SectionTitle from "./SectionTitle";

const containerStyle: CSSProperties = {
  width: "800px",
  backgroundColor: "#eee",
};

const meta = {
  title: "Common/SectionTitle",
  component: SectionTitle,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  decorators: [
    (Story) => (
      <div style={containerStyle}>
        <Story />
      </div>
    ),
  ],
  args: { title: "セクションタイトル" },
  argTypes: {},
} satisfies Meta<typeof SectionTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {};
