import { SKILLS } from "./SkillsData";
import { SkillCard } from "./SkillCard";
import styles from "./Skills.module.css";

export const Skills = () => (
    <section className={styles.main_skills} id={"skills"}>
        <div className={styles.container}>
            <h2 className={styles.section_title}>Stack Tecnológico</h2>
            <div className={styles.slider_wrapper}>
                <div className={styles.slider_track}>
                    {[...SKILLS, ...SKILLS].map((skill, index) => (
                        <SkillCard key={index} {...skill} />
                    ))}
                </div>
            </div>
        </div>
    </section>
);