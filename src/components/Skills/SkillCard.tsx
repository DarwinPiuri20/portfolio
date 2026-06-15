import styles from "./Skills.module.css";
import type {Skill} from "../../types/types.ts";
import {useTheme} from "../../context/useTheme.ts";

type SkillCardProps = Omit<Skill, "id"> & { id: number };

export const SkillCard = ({ id, name, icon }: SkillCardProps) => {
    const { theme } = useTheme();

    return (
        <div className={styles.skill_card}>
            <div
                className={styles.icon_wrapper}
                style={{ animationDelay: `${id * 0.3}s` }}
            >
                <img
                    src={icon}
                    alt={name}
                    className={`${styles.icon} ${theme === 'dark' ? styles.icon_dark : styles.icon_light}`}
                />
            </div>
            <span className={styles.skill_name}>{name}</span>
        </div>
    );
};