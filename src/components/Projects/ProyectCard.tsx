import type {Project} from "../../types/types.ts";
import styles from "./Projects.module.css";

type ProjectCardProps = Omit<Project, "id">

export const ProjectCard = ({ title, description, tags, image, link }:ProjectCardProps) => (
    <div className={styles.project_card}>
        <div className={styles.image_wrapper}>
            <img className="" src={image} alt={title} />
        </div>
        <div className={styles.content}>
            <div className={styles.tags}>
                {tags.map((tag) => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                ))}
            </div>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.description}>{description}</p>
            <a href={link} className={styles.link}>
                Ver más <span className={"pi pi-arrow-right"}></span>
            </a>
        </div>
    </div>
);