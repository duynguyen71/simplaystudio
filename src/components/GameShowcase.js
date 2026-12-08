import React, { useCallback, useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  Icon,
  IconButton,
  Image,
  Modal,
  ModalCloseButton,
  ModalContent,
  ModalOverlay,
  Stack,
  Text,
  VStack,
  VisuallyHidden,
} from "@chakra-ui/react";
import { ChevronLeftIcon, ChevronRightIcon } from "@chakra-ui/icons";
import { FaSteam } from "react-icons/fa";
import { motion, useReducedMotion } from "framer-motion";
import { PUBLIC_IMAGE_URL, PUBLIC_VIDEO_URL } from "../hooks";

const STEAM_GRADIENT = "linear(to-r, #1a9fff, #66c0f4)";

const SteamButton = ({ link, comingSoon }) => (
  <Button
    as="a"
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    size="lg"
    leftIcon={<Icon as={FaSteam} boxSize="1.4rem" />}
    bgGradient={STEAM_GRADIENT}
    color="white"
    borderRadius="full"
    px="2rem"
    boxShadow="0 6px 20px rgba(26, 159, 255, 0.45)"
    _hover={{
      transform: "translateY(-2px)",
      boxShadow: "0 8px 26px rgba(26, 159, 255, 0.6)",
    }}
    _active={{ transform: "translateY(0)" }}
  >
    {comingSoon ? "Wishlist on Steam" : "Play on Steam"}
  </Button>
);

const Reveal = ({ children, delay = 0 }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

const GameShowcase = ({ game }) => {
  const { showcase, name, comingSoon } = game;
  const steamLink = game.platform?.steam?.link;
  const shots = showcase.screenshots || [];
  const [openIndex, setOpenIndex] = useState(null);
  // The hero art already shows the game's logo: draw it whole, with no logo on top.
  const logoInArt = Boolean(showcase.heroHasLogo);

  const showPrev = useCallback(
    () => setOpenIndex((i) => (i - 1 + shots.length) % shots.length),
    [shots.length],
  );
  const showNext = useCallback(
    () => setOpenIndex((i) => (i + 1) % shots.length),
    [shots.length],
  );

  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e) => {
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex, showPrev, showNext]);

  return (
    <Box w="100%" pb={{ base: "3rem", md: "5rem" }}>
      {/* Hero */}
      {logoInArt && (
        <Box position="relative" w="100%">
          <Image
            src={`${PUBLIC_IMAGE_URL}/${showcase.hero}`}
            alt=""
            w="100%"
            maxH="80vh"
            objectFit="cover"
            display="block"
          />
          <Box
            position="absolute"
            inset={0}
            bgGradient="linear(to-b, transparent 85%, #1A202C 100%)"
          />
        </Box>
      )}
      <Box
        position="relative"
        w="100%"
        minH={logoInArt ? undefined : { base: "26rem", md: "34rem", xl: "40rem" }}
        bgImage={logoInArt ? undefined : `url(${PUBLIC_IMAGE_URL}/${showcase.hero})`}
        bgSize="cover"
        bgPosition="center"
        display="flex"
        alignItems="flex-end"
        pt={logoInArt ? { base: "1.5rem", md: "2rem" } : undefined}
      >
        {!logoInArt && (
          <Box
            position="absolute"
            inset={0}
            bgGradient="linear(to-b, rgba(23,25,35,0.15) 0%, rgba(23,25,35,0.45) 55%, #1A202C 100%)"
          />
        )}
        <Container
          maxW="72rem"
          position="relative"
          pb={{ base: "2rem", md: "3rem" }}
        >
          <VStack spacing={{ base: "1rem", md: "1.25rem" }} textAlign="center">
            {logoInArt ? (
              <VisuallyHidden as="h1">{name}</VisuallyHidden>
            ) : (
              <Heading as="h1" w={{ base: "85%", md: "34rem" }} maxW="100%" m={0}>
                <Image
                  src={`${PUBLIC_IMAGE_URL}/${showcase.logo}`}
                  alt={name}
                  w="100%"
                  filter="drop-shadow(0 8px 24px rgba(0,0,0,0.6))"
                />
              </Heading>
            )}
            {showcase.tagline && (
              <Text
                fontSize={{ base: "md", md: "xl" }}
                maxW="40rem"
                color="whiteAlpha.900"
                textShadow="0 2px 8px rgba(0,0,0,0.8)"
              >
                {showcase.tagline}
              </Text>
            )}
            <Stack
              direction={{ base: "column", sm: "row" }}
              spacing="1rem"
              align="center"
            >
              {steamLink && (
                <SteamButton link={steamLink} comingSoon={comingSoon} />
              )}
              {comingSoon && (
                <Text
                  fontSize="sm"
                  fontWeight="semibold"
                  letterSpacing="0.12em"
                  textTransform="uppercase"
                  color="#66c0f4"
                >
                  Coming soon
                </Text>
              )}
            </Stack>
          </VStack>
        </Container>
      </Box>

      <Container
        maxW={{ base: "72rem", xl: "88rem", "2xl": "100rem" }}
        px={{ base: "1rem", md: "2rem" }}
      >
        {/* Clip: a silent looping video in place of a trailer */}
        {!showcase.trailer && showcase.clip && (
          <Reveal>
            <Box
              mt={{ base: "2rem", md: "3rem" }}
              mx="auto"
              maxW="72rem"
              borderRadius="xl"
              overflow="hidden"
              border="1px solid"
              borderColor="whiteAlpha.300"
              boxShadow="0 12px 40px rgba(0,0,0,0.45)"
              bg="black"
            >
              <Box
                as="video"
                src={`${PUBLIC_VIDEO_URL}/${showcase.clip}`}
                autoPlay
                loop
                muted
                playsInline
                aria-label={`${name} gameplay`}
                display="block"
                w="100%"
                style={{ aspectRatio: showcase.clipAspect || "16 / 9" }}
              />
            </Box>
          </Reveal>
        )}

        {/* Trailer */}
        {showcase.trailer && (
          <Reveal>
            <Box
              mt={{ base: "2rem", md: "3rem" }}
              mx="auto"
              maxW="72rem"
              borderRadius="xl"
              overflow="hidden"
              border="1px solid"
              borderColor="whiteAlpha.300"
              boxShadow="0 12px 40px rgba(0,0,0,0.45)"
              bg="black"
            >
              <Box
                as="iframe"
                src={`https://www.youtube-nocookie.com/embed/${showcase.trailer}?rel=0`}
                title={`${name} trailer`}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                display="block"
                w="100%"
                border="0"
                style={{ aspectRatio: "16 / 9" }}
              />
            </Box>
          </Reveal>
        )}

        {/* Features */}
        {showcase.features?.length > 0 && (
          <VStack
            spacing={{ base: "3rem", md: "5rem" }}
            mt={{ base: "3rem", md: "5rem" }}
            align="stretch"
          >
            {showcase.features.map((feature, index) => (
              <Reveal key={feature.title}>
                <Stack
                  direction={{
                    base: "column",
                    md: index % 2 === 0 ? "row" : "row-reverse",
                  }}
                  spacing={{ base: "1.25rem", md: "3rem" }}
                  align="center"
                >
                  <Box
                    flex={{ md: 1.4, xl: 2 }}
                    w="100%"
                    borderRadius="xl"
                    overflow="hidden"
                    border="1px solid"
                    borderColor="whiteAlpha.300"
                    boxShadow="0 12px 40px rgba(0,0,0,0.45)"
                    bg="black"
                  >
                    {feature.image ? (
                      <Image
                        src={`${PUBLIC_IMAGE_URL}/${feature.image}`}
                        alt={feature.title}
                        loading="lazy"
                        display="block"
                        w="100%"
                        objectFit="cover"
                        style={{ aspectRatio: feature.aspect || "960 / 444" }}
                      />
                    ) : (
                      <Box
                        as="video"
                        src={`${PUBLIC_VIDEO_URL}/${feature.video}`}
                        autoPlay
                        loop
                        muted
                        playsInline
                        aria-label={feature.title}
                        display="block"
                        w="100%"
                        style={{ aspectRatio: feature.aspect || "960 / 444" }}
                      />
                    )}
                  </Box>
                  <VStack
                    flex="1"
                    align={{ base: "center", md: "flex-start" }}
                    textAlign={{ base: "center", md: "left" }}
                    spacing="0"
                  >
                    <Heading
                      as="h2"
                      fontFamily="'Exo 2', sans-serif"
                      fontStyle="italic"
                      fontWeight="900"
                      textTransform="uppercase"
                      letterSpacing="0.02em"
                      lineHeight="1.05"
                      fontSize={{ base: "2rem", md: "2.75rem", xl: "3.25rem" }}
                      color="white"
                    >
                      {feature.title}
                    </Heading>
                    {feature.text && (
                      <Text color="gray.400" fontSize="lg">
                        {feature.text}
                      </Text>
                    )}
                  </VStack>
                </Stack>
              </Reveal>
            ))}
          </VStack>
        )}

        {/* Screenshots */}
        {shots.length > 0 && (
          <Box mt={{ base: "3.5rem", md: "6rem" }}>
            {/* Wraps like a grid, but a last row that isn't full sits in the middle. */}
            <Flex wrap="wrap" justify="center" gap="1rem">
              {shots.map((shot, index) => (
                <Box
                  key={shot}
                  w={{
                    base: "100%",
                    sm: "calc((100% - 1rem) / 2)",
                    xl: "calc((100% - 4rem) / 5)",
                  }}
                >
                  <Reveal delay={(index % 5) * 0.08}>
                    <Box
                      as="button"
                      type="button"
                      aria-label={`Open screenshot ${index + 1}`}
                      onClick={() => setOpenIndex(index)}
                      display="block"
                      w="100%"
                      borderRadius="lg"
                      overflow="hidden"
                      border="1px solid"
                      borderColor="whiteAlpha.200"
                    >
                      <Image
                        src={`${PUBLIC_IMAGE_URL}/${shot}`}
                        alt={`${name} screenshot ${index + 1}`}
                        loading="lazy"
                        w="100%"
                        aspectRatio={16 / 9}
                        objectFit="cover"
                        transition="transform 0.3s ease"
                        _hover={{ transform: "scale(1.05)" }}
                      />
                    </Box>
                  </Reveal>
                </Box>
              ))}
            </Flex>
          </Box>
        )}

        {/* Closing call to action */}
        {steamLink && (
          <Reveal>
            <VStack
              mt={{ base: "3.5rem", md: "6rem" }}
              spacing={{ base: "1.5rem", md: "2rem" }}
              textAlign="center"
            >
              <SteamButton link={steamLink} comingSoon={comingSoon} />
            </VStack>
          </Reveal>
        )}
      </Container>

      {/* Screenshot viewer */}
      <Modal
        isOpen={openIndex !== null}
        onClose={() => setOpenIndex(null)}
        size="6xl"
        isCentered
      >
        <ModalOverlay bg="blackAlpha.900" />
        <ModalContent bg="transparent" boxShadow="none" mx="1rem">
          <ModalCloseButton top="-2.5rem" right="0" />
          {openIndex !== null && (
            <Box position="relative">
              <Image
                src={`${PUBLIC_IMAGE_URL}/${shots[openIndex]}`}
                alt={`${name} screenshot ${openIndex + 1}`}
                w="100%"
                borderRadius="md"
              />
              <HStack
                position="absolute"
                inset={0}
                justify="space-between"
                px="0.5rem"
                pointerEvents="none"
              >
                <IconButton
                  aria-label="Previous screenshot"
                  icon={<ChevronLeftIcon boxSize="2rem" />}
                  onClick={showPrev}
                  isRound
                  bg="blackAlpha.600"
                  pointerEvents="auto"
                />
                <IconButton
                  aria-label="Next screenshot"
                  icon={<ChevronRightIcon boxSize="2rem" />}
                  onClick={showNext}
                  isRound
                  bg="blackAlpha.600"
                  pointerEvents="auto"
                />
              </HStack>
            </Box>
          )}
        </ModalContent>
      </Modal>
    </Box>
  );
};

export default GameShowcase;
