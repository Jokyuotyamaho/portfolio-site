import type { Meta, StoryObj } from "@storybook/react-vite";
import { slides } from "../../data/portfolio";
import Slideshow from "./Slideshow";

const meta = {
  title: "Portfolio/Slideshow",
  component: Slideshow,
  parameters: { layout: "fullscreen" },
  args: { slides },
} satisfies Meta<typeof Slideshow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Sample: Story = {};

export const SingleImage: Story = {
  args: { slides: slides.slice(0, 1) },
};

export const ManyImages: Story = {
  args: {
    slides: Array.from({ length: 8 }, (_, index) => ({
      ...slides[index % slides.length],
      alt: `スライド画像 ${index + 1}`,
    })),
  },
};
