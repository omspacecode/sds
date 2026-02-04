import { useMediaQuery } from "hooks";
import { Flex, Section } from "layout";
import { Button, Form, Input, Text, TextContentTitle } from "primitives";

export function WelcomeHero() {
  const { isMobile } = useMediaQuery();
  const sectionPadding = isMobile ? "600" : "1600";
  const flexGap = isMobile ? "600" : "1200";

  return (
    <>
      <Section padding={sectionPadding}>
        <Flex
          container
          direction="column"
          alignPrimary="center"
          alignSecondary="center"
          gap={flexGap}
          type="third"
        >
          <Flex direction="column" alignPrimary="center" gap="400">
            <h1 className="hero-title">
              Elevate Your Experience
            </h1>
            <Text className="hero-subtitle">
              Discover a world of possibilities with our Simple Design System. Build beautiful, accessible interfaces with ease.
            </Text>
          </Flex>
          <Button variant="primary" onPress={() => {}}>
            Get Started
          </Button>
        </Flex>
      </Section>

      <Section padding={sectionPadding} variant="stroke">
        <Flex
          container
          wrap
          gap={flexGap}
          direction="column"
          alignPrimary="center"
          alignSecondary="center"
          type="third"
        >
          <TextContentTitle
            align="center"
            title="Welcome Home"
            subtitle={<>We're happy to have&nbsp;you.</>}
          />
          <Form singleLine>
            <Input aria-label="Email address" placeholder="you@example.com" />
            <Button onPress={() => {}} variant="neutral">
              Get updates
            </Button>
          </Form>
        </Flex>
      </Section>
    </>
  );
}
