import { createRoot } from 'react-dom/client';
import { StrictMode } from 'react';

import Header from "./components/Header";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import ProjectList from "./components/ProjectList";

import homepageProjects from "../data/homepage-projects";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <Header
            title="Owen Gebhardt"
            subtitle='Expressive, carefully-architected experiences, built in modern engines or from the ground up.'
            variant="games"
        />
        <Nav
            pageName="games"
        />
        <main>
            <ProjectList
                data={homepageProjects}
                tagFilter={"games"}
            />
        </main>
        <Footer variant='games'/>
    </StrictMode>
);
