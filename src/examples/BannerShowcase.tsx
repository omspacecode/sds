import { Banner } from "compositions";
import { Flex, Section } from "layout";
import { TextContentHeading } from "primitives";

export function BannerShowcase() {
  return (
    <Section variant="neutral" padding="1200">
      <Flex direction="column" gap="1200">
        <Flex direction="column" gap="400">
          <TextContentHeading>Gradient Banner - Rotating Icosahedron</TextContentHeading>
          <Banner variant="gradient" height="medium" />
        </Flex>

        <Flex direction="column" gap="400">
          <TextContentHeading>Animated Shapes - Cubes and Sphere</TextContentHeading>
          <Banner variant="animated-shapes" height="medium" />
        </Flex>

        <Flex direction="column" gap="400">
          <TextContentHeading>Particles - Dynamic Particle System</TextContentHeading>
          <Banner variant="particles" height="medium" />
        </Flex>
      </Flex>
    </Section>
  );
}
