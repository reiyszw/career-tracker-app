import React from "react";
import SideMenu from "./SideMenu";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./Dashboard";
import ProjectList from "./ProjectList";
import SkillList from "./SkillList";

const App = () => {
    const sideMenuItems = [
        {
            name: "ダッシュボード",
            path: "/",
            icon: "dashboard",
        },
        {
            name: "プロジェクト一覧",
            path: "/projects",
            icon: "projects",
        },
        {
            name: "スキル一覧",
            path: "/skills",
            icon: "skills",
        },
    ];

    return (
        <div className="flex">
            <SideMenu items={sideMenuItems} />
            <main>
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/projects" element={<ProjectList />} />
                    <Route path="/skills" element={<SkillList />} />
                </Routes>
            </main>
        </div>
    );
};

export default App;
