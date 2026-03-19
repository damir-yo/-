import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./widgets/AdminSidebar/Sidebar";
import Users from "./pages/Users";
import Import from "./pages/Import";

import StudentPage from "./pages/StudentPage";
import CuratorPage from "./pages/CuratorPage";

import LoginForm from "./widgets/Auth/LoginForm";
import RegisterForm from "./widgets/Auth/RegisterForm";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/*auth*/}
                <Route path="/login" element={<LoginForm />} />
                <Route path="/register" element={<RegisterForm />} />

                {/*админ*/}
                <Route
                    path="/admin/*"
                    element={
                        <div style={{ display: "flex" }}>
                            <Sidebar />
                            <div style={{ flex: 1, padding: "20px" }}>
                                <Routes>
                                    <Route path="users" element={<Users />} />
                                    <Route path="import" element={<Import />} />
                                </Routes>
                            </div>
                        </div>
                    }
                />

                {/*студент*/}
                <Route path="/student/*" element={<StudentPage />} />

                {/*куратор*/}
                <Route path="/curator/*" element={<CuratorPage />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;