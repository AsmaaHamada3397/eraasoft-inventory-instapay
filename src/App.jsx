
import Inventory from "./pages/Inventory";
import PhoneTask from "./pages/PhoneTask";

import { BrowserRouter, Link, Route, Routes } from "react-router";

export default function App() {
  return (
    <BrowserRouter>
      <div>
        <div className="bg-black p-6">
          <div className="flex gap-5 justify-between">
            <h1 className="text-white">EraaSoft Tasks</h1>

            <div className="flex gap-4">
              <Link to="/inventory">Inventory</Link>
              <Link to="/instapay">InstaPay4</Link>
            </div>
          </div>
        </div>

        <Routes>
          <Route path="/" element={<PhoneTask/>} />
          <Route path="/inventory" element={<PhoneTask />} />
          <Route path="/instapay" element={<Inventory />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
