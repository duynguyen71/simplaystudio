import { Flex, Image, Link } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { PUBLIC_IMAGE_URL } from "../hooks";

export default function WithAction() {
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setShowNavbar(false); // scrolling down
      } else {
        setShowNavbar(true); // scrolling up
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <Flex
      position={"sticky"}
      top={showNavbar ? 0 : "-120px"}
      transition="top 0.3s ease-in-out"
      justifyContent={"center"}
      alignContent={"center"}
      alignItems={"center"}
      w={"100%"}
      py={2}
      bg={"rgba(26, 32, 44, 0.85)"}
      backdropFilter={"blur(10px)"}
      zIndex={1000}
    >
      <Link as={RouterLink} to="/" aria-label="Simplay Studio home" py={1}>
        <Image
          src={`${PUBLIC_IMAGE_URL}/simplay-logo.webp`}
          alt="Simplay Studio"
          htmlWidth="936"
          htmlHeight="214"
          h={{ base: "3.5rem", md: "4.5rem" }}
          w="auto"
        />
      </Link>
    </Flex>
  );
}
