import Navbar from "../components/Navbar.tsx";
import {About} from "../components/About/About.tsx";
import {Projects} from "../components/Projects/Projects.tsx";
import {Skills} from "../components/Skills/Skills.tsx";
import {Contact} from "../components/Contact/Contact.tsx";
import {Footer} from "../components/Footer/Footer.tsx";


export const Home = () => {

    return (

        <section>
            <Navbar/>
            <About/>
            <Projects/>
            <Skills/>
            <Contact/>
            <Footer/>
        </section>
    )
}