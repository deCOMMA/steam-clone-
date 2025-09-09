import React from "react";
import GeneralEP from "../../page/editProfile/GeneralEP";
import AvatarEP from "../../page/editProfile/AvatarEP";
import BackgroundEP from "../../page/editProfile/BackgroundEP";
import ThemeEP from "../../page/editProfile/ThemeEP";
import { Link, useLocation } from "react-router-dom";
import { routeEditProfile } from "../../router/router";


const NavigateEP = () => {
    const local = useLocation().pathname;
    return (
        <div className="edit_nav">
            <ul className="edit_nav-ul">
                {
                    routeEditProfile.map(nav => (
                        <li className={local == nav.path ? "edit_nav-li active" : "edit_nav-li"}>
                            <Link className="edit_nav-item" to={nav.path}>{nav.children}</Link>
                        </li>
                    ))
                }
            </ul>
        </div>
    )
}

export default NavigateEP;