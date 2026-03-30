import {  Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout";
import Home from "./pages/Home";
import MyPantry from "./pages/MyPantry";
import Mealplanner from "./pages/Mealplanner";
import SignIn from "./pages/SignIn";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="mypantry" element={<MyPantry />} />
        <Route path="mealplanner" element={<Mealplanner />} />
      </Route>
      <Route path="/sign-in" element={<SignIn />} />
    </Routes>
  );
}

export default App;
