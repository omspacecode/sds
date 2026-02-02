import type { Meta, StoryObj } from "@storybook/react";
import { BannerThree } from "compositions";

const meta = {
  title: "Compositions/Banner",
  component: BannerThree,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof BannerThree>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Gradient: Story = {
  args: {
    variant: "gradient",
    height: "medium",
  },
  render: (args) => (
    <div style={{ width: "100vw" }}>
      <BannerThree {...args} />
    </div>
  ),
};

export const AnimatedShapes: Story = {
  args: {
    variant: "animated-shapes",
    height: "medium",
  },
  render: (args) => (
    <div style={{ width: "100vw" }}>
      <BannerThree {...args} />
    </div>
  ),
};

export const Particles: Story = {
  args: {
    variant: "particles",
    height: "medium",
  },
  render: (args) => (
    <div style={{ width: "100vw" }}>
      <BannerThree {...args} />
    </div>
  ),
};

export const Small: Story = {
  args: {
    variant: "gradient",
    height: "small",
  },
  render: (args) => (
    <div style={{ width: "100vw" }}>
      <BannerThree {...args} />
    </div>
  ),
};

export const Large: Story = {
  args: {
    variant: "animated-shapes",
    height: "large",
  },
  render: (args) => (
    <div style={{ width: "100vw" }}>
      <BannerThree {...args} />
    </div>
  ),
};
