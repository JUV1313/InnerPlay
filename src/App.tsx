import { Route, Routes } from "react-router-dom";
import Index from "@/pages/Index";
import ExperiencePage from "@/pages/ExperiencePage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/experience/:id" element={<ExperiencePage />} />
    </Routes>
  );
}
