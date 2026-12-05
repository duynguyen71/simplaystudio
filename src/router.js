import {
  createBrowserRouter,
  Navigate,
  useLocation,
  useParams,
} from "react-router-dom";
import RootLayout from "./RootLayout";
import HomePage from "./pages/HomePage";
import ArticleList from "./pages/ArticlesPage";
import PrivacyPage from "./pages/PrivacyPage";
import GamesPage from "./pages/GamesPage";
import GameDetailPage from "./pages/GameDetailPage";
import NotFoundPage from "./pages/NotFound";
import Contact from "./pages/Contact";
import ArticlePage from "./pages/ArticlePage";
import ReleaseNote from "./pages/ReleaseNote";
import KnifeGamePrivacy from "./pages/KnifeGamePrivacy";

const LegacyPrefixRedirect = () => {
  const { "*": rest } = useParams();
  const { search, hash } = useLocation();
  return <Navigate to={`/${rest}${search}${hash}`} replace />;
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "articles",
        element: <ArticleList />,
      },
      {
        path: "articles/:id",
        element: <ArticlePage />,
      },
      {
        path: "privacy",
        element: <PrivacyPage />,
      },
      {
        path: "knifegame/privacy",
        element: <KnifeGamePrivacy />,
      },
      {
        path: "games/:name",
        element: <GameDetailPage />,
      },
      {
        path: "games",
        element: <GamesPage />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "release-note",
        element: <ReleaseNote />,
      },
    ],
  },
  {
    // Old GitHub Pages URLs had a /simplaystudio prefix; send them to the real route.
    path: "/simplaystudio/*",
    element: <LegacyPrefixRedirect />,
  },
  {
    path: "/simplaystudio",
    element: <Navigate to="/" replace />,
  },
]);

export default router;
