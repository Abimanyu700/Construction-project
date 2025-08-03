import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import JoinPage from './components/JoinPage/JoinPage';
import ClientPlanStep from './components/JoinPage/ClientPlanStep';
import BuildingTypeStep from './components/JoinPage/BuildingTypeStep';
import PlanMeasurementStep from './components/JoinPage/PlanMeasurementStep';
import BuildingFacingStep from './components/JoinPage/BuildingFacingStep';
import SelectFloorsStep from "./components/JoinPage/SelectFloorsStep";
import SelectInteriorTypeStep from "./components/JoinPage/SelectInteriorTypeStep";
import CreateAccountStep from "./components/JoinPage/CreateAccountStep";

import { FormProvider } from './context/FormContext'; // ✅ Import FormProvider
import Home from "./pages/Home";
import Login from "./components/JoinPage/Login";

function App() {
  return (
    <FormProvider> {/* ✅ Wrap everything inside FormProvider */}
      <Router>
        <Routes>
          <Route path="/" element={<JoinPage />} />
          <Route path="/client-plan" element={<ClientPlanStep />} />
          <Route path="/home" element={<Home />} />
          <Route path="/login" element={<Login />} />


          <Route path="/building-type" element={<BuildingTypeStep />} />
          <Route path="/plan-measurement" element={<PlanMeasurementStep />} />
          <Route path="/building-facing" element={<BuildingFacingStep />} />
          <Route path="/next-step-after-floor" element={<SelectFloorsStep />} />
          <Route path="/interior-type" element={<SelectInteriorTypeStep />} />
          <Route path="/create-account" element={<CreateAccountStep />} />
        </Routes>
      </Router>
    </FormProvider>
  );
}

export default App;
