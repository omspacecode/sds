import { Hero } from "compositions";
import { useMediaQuery } from "hooks";
import { Flex, FlexItem, Section } from "layout";
import { Image, Text, TextContentHeading, TextContentTitle } from "primitives";
import { Card, StatsCard } from "compositions/Cards/Cards";
import { IconStar } from "icons";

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
            <StatsCard
              icon={<IconStar />}
              stat="Innovation"
              description="Constantly pushing boundaries and exploring new possibilities."
            />
            <StatsCard
              icon={<IconStar />}
              stat="Accessibility"
              description="Ensuring design is inclusive and available to everyone."
            />
            <StatsCard
              icon={<IconStar />}
              stat="Collaboration"
              description="Working together to create better outcomes for all."
            />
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
            <Card
              padding="600"
              variant="default"
              direction="vertical"
              align="center"
              asset={
                <Image
                  src="https://picsum.photos/seed/person1/400/400"
                  alt="Team member"
                  aspectRatio="1-1"
                  size="medium"
                />
              }
            >
              <Flex direction="column" alignSecondary="center" gap="200">
                <TextContentHeading
                  align="center"
                  heading="Alex Johnson"
                  subheading="Design Director"
                />
                <Text>
                  Leading the vision and strategy for our design systems.
                </Text>
              </Flex>
            </Card>

            <Card
              padding="600"
              variant="default"
              direction="vertical"
              align="center"
              asset={
                <Image
                  src="https://picsum.photos/seed/person2/400/400"
                  alt="Team member"
                  aspectRatio="1-1"
                  size="medium"
                />
              }
            >
              <Flex direction="column" alignSecondary="center" gap="200">
                <TextContentHeading
                  align="center"
                  heading="Sarah Chen"
                  subheading="Lead Engineer"
                />
                <Text>
                  Building robust and scalable component libraries.
                </Text>
              </Flex>
            </Card>

            <Card
              padding="600"
              variant="default"
              direction="vertical"
              align="center"
              asset={
                <Image
                  src="https://picsum.photos/seed/person3/400/400"
                  alt="Team member"
                  aspectRatio="1-1"
                  size="medium"
                />
              }
            >
              <Flex direction="column" alignSecondary="center" gap="200">
                <TextContentHeading
                  align="center"
                  heading="Marcus Lee"
                  subheading="Product Manager"
                />
                <Text>
                  Connecting design and business to drive impact.
                </Text>
              </Flex>
            </Card>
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
