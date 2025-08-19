import React from "react";
import { Link } from "react-router-dom";

const SideMenu = ({ items }) => {
    return (
        <ul>
            {items.map(({ name, path, icon }) => (
                <li key={name}>
                    <Link to={path}>
                        <i className={`icon-${icon}`}></i>
                        {name}
                    </Link>
                </li>
            ))}
        </ul>
    );
};

export default SideMenu;
