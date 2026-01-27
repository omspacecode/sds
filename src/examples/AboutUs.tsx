import { Hero } from "compositions";
import { useMediaQuery } from "hooks";
import { Flex, FlexItem, Section } from "layout";
import {
  Avatar,
  AvatarBlock,
  Image,
  Text,
  TextContentHeading,
  TextContentTitle,
} from "primitives";

export function AboutUs() {
  const { isMobile } = useMediaQuery();
  const sectionPadding = isMobile ? "600" : "1600";
  const flexGap = isMobile ? "600" : "1200";

  return (
    <>
      {/* Hero Section */}
      <Hero variant="stroke">
        <TextContentTitle
          align="center"
          title="About Us"
          subtitle={
            <>
              Crafting exceptional design experiences through innovation,
              collaboration, and a commitment to excellence.
            </>
          }
        />
      </Hero>

      {/* Mission Section */}
      <Section padding={sectionPadding} variant="neutral">
        <Flex
          container
          direction="column"
          alignPrimary="center"
          alignSecondary="center"
          gap={flexGap}
        >
          <TextContentHeading
            align="center"
            heading="Our Mission"
            subheading="Building the future of design"
          />
          <Flex
            direction={isMobile ? "column" : "row"}
            gap={flexGap}
            alignSecondary="center"
          >
            <FlexItem size={isMobile ? "fill" : "half"}>
              <Image
                src="https://picsum.photos/seed/Mission/600/400"
                alt="Our mission"
                aspectRatio="16-9"
                size="large"
              />
            </FlexItem>
            <FlexItem size={isMobile ? "fill" : "half"}>
              <Flex direction="column" gap="600">
                <Text>
                  We believe that great design is more than aesthetics. It's
                  about solving real problems, creating meaningful experiences,
                  and making technology accessible to everyone.
                </Text>
                <Text>
                  Our mission is to empower designers and developers with tools
                  and components that help them build beautiful, accessible, and
                  user-friendly interfaces.
                </Text>
              </Flex>
            </FlexItem>
          </Flex>
        </Flex>
      </Section>

      {/* Values Section */}
      <Section padding={sectionPadding} variant="stroke">
        <Flex
          container
          direction="column"
          alignPrimary="center"
          alignSecondary="center"
          gap={flexGap}
        >
          <TextContentHeading
            align="center"
            heading="Our Values"
            subheading="Guiding principles that drive us"
          />
          <Flex
            direction={isMobile ? "column" : "row"}
            gap={flexGap}
            type="third"
            container
          >
            <Flex direction="column" gap="400" alignSecondary="center">
              <TextContentHeading
                align="center"
                heading="Innovation"
                subheading="Constantly pushing boundaries"
              />
              <Text align="center">
                We explore new possibilities and embrace creative solutions to
                complex problems.
              </Text>
            </Flex>

            <Flex direction="column" gap="400" alignSecondary="center">
              <TextContentHeading
                align="center"
                heading="Accessibility"
                subheading="Design for everyone"
              />
              <Text align="center">
                We ensure that our designs are inclusive and available to all,
                regardless of ability.
              </Text>
            </Flex>

            <Flex direction="column" gap="400" alignSecondary="center">
              <TextContentHeading
                align="center"
                heading="Collaboration"
                subheading="Stronger together"
              />
              <Text align="center">
                We believe that working together leads to better outcomes and
                more creative solutions.
              </Text>
            </Flex>
          </Flex>
        </Flex>
      </Section>

      {/* Team Section */}
      <Section padding={sectionPadding} variant="brand">
        <Flex
          container
          direction="column"
          alignPrimary="center"
          alignSecondary="center"
          gap={flexGap}
        >
          <TextContentHeading
            align="center"
            heading="Meet Our Team"
            subheading="Talented people creating amazing experiences"
          />
          <Flex
            direction={isMobile ? "column" : "row"}
            gap={flexGap}
            type="third"
            container
          >
            <Flex direction="column" gap="600" alignSecondary="center">
              <Image
                src="https://picsum.photos/seed/person1/400/400"
                alt="Team member"
                aspectRatio="1-1"
                size="medium"
              />
              <AvatarBlock title="Alex Johnson" description="Design Director">
                <Avatar initials="AJ" />
              </AvatarBlock>
              <Text align="center">
                Leading the vision and strategy for our design systems.
              </Text>
            </Flex>

            <Flex direction="column" gap="600" alignSecondary="center">
              <Image
                src="https://picsum.photos/seed/person2/400/400"
                alt="Team member"
                aspectRatio="1-1"
                size="medium"
              />
              <AvatarBlock title="Sarah Chen" description="Lead Engineer">
                <Avatar initials="SC" />
              </AvatarBlock>
              <Text align="center">
                Building robust and scalable component libraries.
              </Text>
            </Flex>

            <Flex direction="column" gap="600" alignSecondary="center">
              <Image
                src="https://picsum.photos/seed/person3/400/400"
                alt="Team member"
                aspectRatio="1-1"
                size="medium"
              />
              <AvatarBlock title="Marcus Lee" description="Product Manager">
                <Avatar initials="ML" />
              </AvatarBlock>
              <Text align="center">
                Connecting design and business to drive impact.
              </Text>
            </Flex>
          </Flex>
        </Flex>
      </Section>

      {/* CTA Section */}
      <Hero variant="brand" padding="2000">
        <TextContentTitle
          align="center"
          title="Ready to build something amazing?"
          subtitle="Join us in creating the future of design systems."
        />
      </Hero>
    </>
  );
}
