import { Banner } from "compositions";
import { Flex, Section } from "layout";
import { Text } from "primitives";

export function BannerShowcase() {
  return (
    <Section variant="neutral">
      <Flex direction="column" gap="1200">
        <Flex direction="column" gap="400">
          <Text className="heading">Gradient Banner</Text>
          <Banner variant="gradient" height="medium" />
        </Flex>

        <Flex direction="column" gap="400">
          <Text className="heading">Animated Shapes Banner</Text>
          <Banner variant="animated-shapes" height="medium" />
        </Flex>

        <Flex direction="column" gap="400">
          <Text className="heading">Particles Banner</Text>
          <Banner variant="particles" height="medium" />
        </Flex>
      </Flex>
    </Section>
  );
}
