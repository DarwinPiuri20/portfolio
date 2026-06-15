import { Menubar } from 'primereact/menubar';
import type {MenuItem} from 'primereact/menuitem';
import {Button} from "primereact/button";
import {useTheme} from "../context/useTheme.ts";



export default function Navbar() {
    const {theme,toggleTheme} = useTheme();

    const logoSrc = theme === 'light' ? 'src/assets/logo/png/logo_black.png' : 'src/assets/logo/png/logo_white.png';

    const end = <Button onClick={toggleTheme} icon={theme === 'light' ? 'pi pi-moon' : 'pi pi-sun'}/>


    const items: MenuItem[] = [

        {
            label: 'About',
            icon: 'pi pi-user',
            command:()=>window.location.href="#about"
        },
        {
            label: 'Projects',
            icon: 'pi pi-folder',
            command:()=>window.location.href="#projects",
        },
        {
            label: 'Skills',
            icon: 'pi pi-code',
            command:()=>window.location.href="#skills",
        },
        {
            label: 'Contact',
            icon: 'pi pi-envelope',
            command:()=>window.location.href="#contact"
        }
    ];

    const start = (
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginRight: '4rem' }}>
            <img alt="logo" src={logoSrc} height="40" />
            <p style={{ margin: 0, fontSize: '1.25rem' }}><strong>Darwin.</strong>dev</p>
        </div>
    );

    return (
        <div style={{
        position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1000,
    }} >
            <Menubar  model={items} start={start}  end={end}   />
        </div>
    )
}
        