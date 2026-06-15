import { PROJECTS } from "./projectsData.ts";
import {ProjectCard} from "./ProyectCard.tsx";
import styles from "./Projects.module.css";



export const  Projects = () => {

    return (

        <section className={styles.main_projects} id={"projects"}>
            <div className={styles.container}>
                <div className={styles.title_container}>
                    <div>
                        <h2 className={styles.project_title}>Proyectos Destacados</h2>
                        <p className={styles.project_subtitle}>Una selección de mis trabajos más recientes y desafiantes.</p>
                    </div>
                    <div className={styles.title_line}></div>
                </div>
                <div className={styles.card_container}>
                    {PROJECTS.map((project) => (
                        <ProjectCard key={project.id} {...project} />
                    ))}
                </div>
            </div>
        </section>
    )
}