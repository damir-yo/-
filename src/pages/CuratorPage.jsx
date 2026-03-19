import CuratorSidebar from "../widgets/CuratorSidebar/Sidebar";
import { Routes, Route } from "react-router-dom";
import Distribution from "./Distribution";
import Analytics from "./Analytics";

function CuratorPage() {
    return (
        <div style={{ display: "flex" }}>
            <CuratorSidebar />

            <div style={{ flex: 1, padding: "20px" }}>
                <Routes>
                    <Route path="/distribution" element={<Distribution />} />
                    <Route path="/analytics" element={<Analytics />} />
                </Routes>
            </div>
        </div>
    );
}

export default CuratorPage;