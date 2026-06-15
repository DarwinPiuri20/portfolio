import styles from './Footer.module.css';


export const Footer = () => {


    return (
        <footer className={styles.footer}>
            <div className={styles.footer_container}>
                <div className={styles.name_container} >
                    <strong>Darwin.</strong>dev
                </div>
                <div className={styles.reserved_container} >
                    © 2026 <strong>Darwin.</strong>dev Built with precision.
                </div>
                <div className={styles.social_container}>
                    <a
                       href="https://github.com/DarwinPiuri20" target="_blank" >GitHub</a>
                    <a
                       href="https://www.linkedin.com/in/darwin-piuri/" target="_blank">LinkedIn</a>
                    <a
                       href="mailto:piuridarwin2@gmail.com" target="_blank" >Email</a>
                </div>
            </div>
        </footer>
    )
}