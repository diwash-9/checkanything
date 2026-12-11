import { Route, Routes } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import CategoryPage from "@/pages/CategoryPage";
import HomePage from "@/pages/HomePage";
import NotFoundPage from "@/pages/NotFoundPage";
import PairPage from "@/pages/PairPage";
import ToolsPage from "@/pages/ToolsPage";
import DiscountTool from "@/pages/tools/DiscountTool";
import PricePerUnitTool from "@/pages/tools/PricePerUnitTool";
import TipSplitTool from "@/pages/tools/TipSplitTool";
import LandVisualizerTool from "@/pages/tools/LandVisualizerTool";
import VolumeVisualizerTool from "@/pages/tools/VolumeVisualizerTool";
import CurrencyVisualizerTool from "@/pages/tools/CurrencyVisualizerTool";
import LengthVisualizerTool from "@/pages/tools/LengthVisualizerTool";
import MassVisualizerTool from "@/pages/tools/MassVisualizerTool";
import TemperatureVisualizerTool from "@/pages/tools/TemperatureVisualizerTool";
import SpeedVisualizerTool from "@/pages/tools/SpeedVisualizerTool";
import DataVisualizerTool from "@/pages/tools/DataVisualizerTool";
import TimeVisualizerTool from "@/pages/tools/TimeVisualizerTool";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="tools" element={<ToolsPage />} />
        <Route path="visualizers" element={<ToolsPage />} />
        <Route path="tools/discount" element={<DiscountTool />} />
        <Route path="tools/tip-split" element={<TipSplitTool />} />
        <Route path="tools/price-per-unit" element={<PricePerUnitTool />} />
        <Route path="tools/land-visualizer" element={<LandVisualizerTool />} />
        <Route path="tools/volume-visualizer" element={<VolumeVisualizerTool />} />
        <Route path="tools/currency-visualizer" element={<CurrencyVisualizerTool />} />
        <Route path="tools/length-visualizer" element={<LengthVisualizerTool />} />
        <Route path="tools/weight-visualizer" element={<MassVisualizerTool />} />
        <Route path="tools/temperature-visualizer" element={<TemperatureVisualizerTool />} />
        <Route path="tools/speed-visualizer" element={<SpeedVisualizerTool />} />
        <Route path="tools/data-visualizer" element={<DataVisualizerTool />} />
        <Route path="tools/time-visualizer" element={<TimeVisualizerTool />} />
        <Route path=":categoryId" element={<CategoryPage />} />
        <Route path=":categoryId/:pairSlug" element={<PairPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
