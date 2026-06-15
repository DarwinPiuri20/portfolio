import type {Skill} from "../../types/types.ts";

import cssIcon from "../../assets/icons/css3-black.svg"
import nodeIcon from "../../assets/icons/nodejs-black.svg"
import reactIcon from "../../assets/icons/react-black.svg"
import tailwindIcon from "../../assets/icons/tailwindcss-black.svg"
import mysqlIcon from "../../assets/icons/mysql-black.svg"
import htmlIcon from "../../assets/icons/html5-black.svg"
import mongoIcon from "../../assets/icons/mongodb-black.svg"
import databaseIcon from "../../assets/icons/database-black.svg"
import wordpressIcon from "../../assets/icons/wordpress-black.svg"
import javascriptIcon from "../../assets/icons/javascript-black.svg"

export const SKILLS: Skill[] = [
    { id: 1, name: "HTML",        icon:htmlIcon  },
    { id: 2, name: "CSS",   icon: cssIcon },
    { id: 3, name: "Javascript",      icon: javascriptIcon },
    { id: 4, name: "Tailwind CSS", icon: tailwindIcon },
    { id: 5, name: "MySQL",   icon: mysqlIcon },
    { id: 6, name: "React",       icon: reactIcon },
    { id: 7, name: "Node.js",       icon: nodeIcon },
    { id: 8, name: "MongoDB",       icon: mongoIcon },
    { id: 9, name: "Database",       icon: databaseIcon },
    { id: 10, name: "Wordpress",       icon: wordpressIcon },
];