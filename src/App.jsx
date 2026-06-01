import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import IngredientPage from "./pages/IngredientPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ingredients/:id" element={<IngredientPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;