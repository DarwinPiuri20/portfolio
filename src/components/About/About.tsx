import styles from './About.module.css'
import {Button} from "primereact/button";


export const About = () => {


    return(
        <header className={styles.hero} id={"about"}>

            <div className={styles.main_container}>
                <div className={styles.title_container}>
                    <span className={styles.stack_text}>Full Stack Developer</span>
                    <h1 className={styles.title}>
                        Construyendo el futuro línea a línea
                    </h1>
                    <p className="">
                        Desarrollador Full Stack especializado en aplicaciones web escalables y experiencias de usuario
                        excepcionales. Transformo ideas complejas en soluciones digitales elegantes.
                    </p>
                    <div className={styles.button_container}>
                        <Button
                           onClick={()=>window.location.href="#projects"}>
                            Ver Proyectos
                        </Button>
                        <Button
                            outlined={true}
                           onClick={()=>window.location.href="#contact"}>
                            Contactar
                        </Button>
                    </div>
                </div>
                <div className={styles.main_img_container}>
                    <div
                        className={styles.img_container}>
                        <img className={styles.img}
                             data-alt="A high-quality studio portrait of a modern software engineer working in a clean, brightly lit office environment. The scene features a sleek workstation with multiple monitors displaying lines of code. The color palette is dominated by professional blues and clean whites, reflecting a high-tech corporate aesthetic. Soft natural light flows from a large window, creating a focused and productive atmosphere."
                             src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJiB7rj_yxesTBfcQTFK0A04dBGshwkJmngEBE1s1coQPGSeBaZSM_yMdu0TGPS-agfnMD7zTTMoAFyVrHPT2b02Whv4OHAXL6y2SWsPSuf05kpcWmRWnj_BPVtT6cDlMpARYDXXgFYM9wbtiMtA1A-GRnMh5qjX3RcI0rIUKZoEM02MsmN2u1JoxG2dISe7JZa92TAwkrjw_A8a0f1J4NplP3E76txPATZ16iD4l7u57NQdYQN6jO9uWexoZ4oWYhd5LJAfRjkbI"/>
                    </div>
                </div>
            </div>
        </header>
    )
}