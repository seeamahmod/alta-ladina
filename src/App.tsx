import { Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { legalPages } from "./data/legal";
import { ArticlePage } from "./pages/Article";
import { Book } from "./pages/Book";
import { Contact } from "./pages/Contact";
import { Dining } from "./pages/Dining";
import { FaqPage } from "./pages/FaqPage";
import { GettingHere } from "./pages/GettingHere";
import { GuidePage } from "./pages/Guide";
import { Home } from "./pages/Home";
import { Journal } from "./pages/Journal";
import { Legal } from "./pages/Legal";
import { Lodge } from "./pages/Lodge";
import { NotFound } from "./pages/NotFound";
import { PackagePage } from "./pages/Package";
import { Packages } from "./pages/Packages";
import { Reviews } from "./pages/Reviews";
import { RoomPage } from "./pages/Room";
import { Rooms } from "./pages/Rooms";
import { SellaRonda } from "./pages/SellaRonda";
import { SkiSchool } from "./pages/SkiSchool";

export const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="rooms" element={<Rooms />} />
      <Route path="rooms/:id" element={<RoomPage />} />
      <Route path="sella-ronda" element={<SellaRonda />} />
      <Route path="ski-school" element={<SkiSchool />} />
      <Route path="ski-school/:id" element={<GuidePage />} />
      <Route path="packages" element={<Packages />} />
      <Route path="packages/:id" element={<PackagePage />} />
      <Route path="book" element={<Book />} />
      <Route path="lodge" element={<Lodge />} />
      <Route path="dining" element={<Dining />} />
      <Route path="journal" element={<Journal />} />
      <Route path="journal/:slug" element={<ArticlePage />} />
      <Route path="getting-here" element={<GettingHere />} />
      <Route path="reviews" element={<Reviews />} />
      <Route path="faq" element={<FaqPage />} />
      <Route path="contact" element={<Contact />} />
      {legalPages.map((p) => (
        <Route key={p.path} path={p.path} element={<Legal page={p} />} />
      ))}
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);
