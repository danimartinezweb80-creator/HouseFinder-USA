import { useState } from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import SearchBar from "./components/SearchBar/SearchBar";
import FeaturedProperties from "./components/FeaturedProperties/FeaturedProperties";
import { Routes, Route } from "react-router-dom";
import PropertyDetails from "./components/PropertyDetails/PropertyDetails";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Hero />
            <SearchBar
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
            <FeaturedProperties searchTerm={searchTerm} />
          </>
        }
      />

      <Route
        path="/property/:id"
        element={<PropertyDetails />}
      />
    </Routes>
  );
}

export default App;