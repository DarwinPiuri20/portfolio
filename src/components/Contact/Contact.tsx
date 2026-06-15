import { useRef, useState } from 'react';
import emails from '@emailjs/browser';
import styles from './Contact.module.css';

export const Contact = () => {
    const formRef = useRef<HTMLFormElement>(null);
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('sending');

        try {
            await emails.sendForm(
                'service_t01l519',
                'template_cph06lh',
                formRef.current!,
                'qTlyEc-OAornBzEGJ'
            );
            setStatus('sent');
            formRef.current?.reset();
        } catch {
            setStatus('error');
        }
    };

    return (
        <section className={styles.main_section} id="contact">
            <div className={styles.container}>
                <div className={styles.container_form}>
                    <div className={styles.title_container}>
                        <h2 className={styles.title}>Trabajemos juntos</h2>
                        <p className={styles.description}>¿Tienes un proyecto en mente? Hablemos sobre cómo puedo ayudarte.</p>
                    </div>

                    <form ref={formRef} className={styles.contact_form} onSubmit={handleSubmit}>
                        <div className={styles.inputs_container}>
                            <div className={styles.input_container}>
                                <label className={styles.labels}>Nombre</label>
                                <input
                                    className={styles.inputs}
                                    name="name"
                                    placeholder="Tu nombre"
                                    type="text"
                                    required
                                />
                            </div>
                            <div className={styles.input_container}>
                                <label className={styles.labels}>Email</label>
                                <input
                                    className={styles.inputs}
                                    name="email"
                                    placeholder="tu@email.com"
                                    type="email"
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className={styles.labels}>Mensaje</label>
                            <textarea
                                className={styles.textarea}
                                name="message"
                                rows={7}
                                placeholder="Cuéntame sobre tu proyecto..."
                                required
                            />
                        </div>
                        <input type="hidden" name="title" value="Nuevo mensaje de contacto" />

                        <button className={styles.button} disabled={status === 'sending'}>
                            {status === 'sending' ? 'Enviando...' : 'Enviar Mensaje'}
                        </button>

                        {status === 'sent' && <p style={{color: 'green'}}>¡Mensaje enviado!</p>}
                        {status === 'error' && <p style={{color: 'red'}}>Error al enviar. Intenta de nuevo.</p>}
                    </form>
                </div>
            </div>
        </section>
    );
};