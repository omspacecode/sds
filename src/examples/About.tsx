import { Footer, Header } from "compositions";
import { useMediaQuery } from "hooks";
import { Flex, FlexItem, Grid, Section } from "layout";
import {
  Button,
  Image,
  Text,
  TextContentHeading,
  TextContentTitle,
} from "primitives";
import { Card } from "compositions";

export function About() {
  const { isMobile, isTabletDown } = useMediaQuery();
  const flexGap = isMobile ? "600" : "1200";
  const sectionPadding = isMobile ? "600" : "1600";
  const heroTitleSize = isMobile ? "2400" : "4000";

  return (
    <>
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <Section padding={heroTitleSize} variant="neutral">
        <Flex container direction="column" alignSecondary="center" gap="200">
          <TextContentTitle align="center" title="Title" subtitle="Subtitle" />
        </Flex>
      </Section>

      {/* Image Panel Section */}
      <Section padding={sectionPadding} variant="default">
        <Panel type="half" gap={flexGap}>
          <Image
            src="https://cdn.builder.io/api/v1/image/assets%2F83db4d91283a4dbc9917f4be2689a9a3%2F3cc4bb157d7d44a28dfd1c85491e8190?format=webp&width=800"
            alt="About us image 1"
            aspectRatio="4-3"
            size="large"
          />
          <Image
            src="https://cdn.builder.io/api/v1/image/assets%2F83db4d91283a4dbc9917f4be2689a9a3%2F3cc4bb157d7d44a28dfd1c85491e8190?format=webp&width=800"
            alt="About us image 2"
            aspectRatio="4-3"
            size="large"
          />
        </Panel>
      </Section>

      {/* Card Grid Content List Section */}
      <Section padding={sectionPadding} variant="default">
        <Flex container direction="column" alignSecondary="stretch" gap={flexGap}>
          <TextContentHeading
            align="start"
            heading="Heading"
            subheading="Subheading"
          />
          <Flex direction="column" gap="600">
            <Card
              direction="horizontal"
              variant="stroke"
              padding="600"
              asset={
                <Image
                  src="https://cdn.builder.io/api/v1/image/assets%2F83db4d91283a4dbc9917f4be2689a9a3%2F3cc4bb157d7d44a28dfd1c85491e8190?format=webp&width=800"
                  alt="Feature 1"
                  aspectRatio="1-1"
                  size="medium"
                />
              }
            >
              <Flex direction="column" gap="400">
                <Flex direction="column" gap="200">
                  <Text elementType="h3" variant="heading">
                    Title
                  </Text>
                  <Text variant="body">
                    Body text for whatever you'd like to say. Add main takeaway
                    points, quotes, anecdotes, or even a very very short story.
                  </Text>
                </Flex>
                <Button variant="neutral">Button</Button>
              </Flex>
            </Card>

            <Card
              direction="horizontal"
              variant="stroke"
              padding="600"
              asset={
                <Image
                  src="https://cdn.builder.io/api/v1/image/assets%2F83db4d91283a4dbc9917f4be2689a9a3%2F3cc4bb157d7d44a28dfd1c85491e8190?format=webp&width=800"
                  alt="Feature 2"
                  aspectRatio="1-1"
                  size="medium"
                />
              }
            >
              <Flex direction="column" gap="400">
                <Flex direction="column" gap="200">
                  <Text elementType="h3" variant="heading">
                    Title
                  </Text>
                  <Text variant="body">
                    Body text for whatever you'd like to say. Add main takeaway
                    points, quotes, anecdotes, or even a very very short story.
                  </Text>
                </Flex>
                <Button variant="neutral">Button</Button>
              </Flex>
            </Card>

            <Card
              direction="horizontal"
              variant="stroke"
              padding="600"
              asset={
                <Image
                  src="https://cdn.builder.io/api/v1/image/assets%2F83db4d91283a4dbc9917f4be2689a9a3%2F3cc4bb157d7d44a28dfd1c85491e8190?format=webp&width=800"
                  alt="Feature 3"
                  aspectRatio="1-1"
                  size="medium"
                />
              }
            >
              <Flex direction="column" gap="400">
                <Flex direction="column" gap="200">
                  <Text elementType="h3" variant="heading">
                    Title
                  </Text>
                  <Text variant="body">
                    Body text for whatever you'd like to say. Add main takeaway
                    points, quotes, anecdotes, or even a very very short story.
                  </Text>
                </Flex>
                <Button variant="neutral">Button</Button>
              </Flex>
            </Card>
          </Flex>
        </Flex>
      </Section>

      {/* Card Grid Image Section */}
      <Section padding={sectionPadding} variant="default">
        <Flex container direction="column" alignSecondary="stretch" gap={flexGap}>
          <TextContentHeading
            align="start"
            heading="Heading"
            subheading="Subheading"
          />
          <Grid
            container
            type="third"
            gap={flexGap}
            alignPrimary="center"
            alignSecondary="stretch"
          >
            {Array.from({ length: 6 }, (_, i) => (
              <Card
                key={i}
                direction="horizontal"
                variant="stroke"
                padding="600"
                asset={
                  <Image
                    src="https://cdn.builder.io/api/v1/image/assets%2F83db4d91283a4dbc9917f4be2689a9a3%2F3cc4bb157d7d44a28dfd1c85491e8190?format=webp&width=800"
                    alt={`Feature ${i + 1}`}
                    aspectRatio="1-1"
                    size="medium"
                  />
                }
              >
                <Flex direction="column" gap="200">
                  <Text elementType="h3" variant="heading">
                    Title
                  </Text>
                  <Text variant="body">
                    Body text for whatever you'd like to say. Add main takeaway
                    points, quotes, anecdotes, or even a very very short story.
                  </Text>
                </Flex>
              </Card>
            ))}
          </Grid>
        </Flex>
      </Section>

      {/* Footer */}
      <Footer />
    </>
  );
}
