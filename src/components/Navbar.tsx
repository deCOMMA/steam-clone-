import React, { RefObject, useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useNavigation } from "react-router-dom";
import logoSteam from "../assets/images/logo_steam.svg";
import logoHeaderTopFamily from "../assets/images/group.svg";
import logoHeaderTopMessage from "../assets/images/message.svg"
import { privatRoutesNavbar, publicRoutesNavbar } from "../router/router";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { authSlice, clearUser } from "../store/reducers/authSlicer";
import "../css/Navbar.css"
import avatar from "../assets/images/ava_newUser.jpg"
export default function Navbar() {

    const navigation = useNavigate()
    const path = useLocation().pathname;
    const lineRef = useRef<HTMLAnchorElement>(null);
    const [activeLinkWidth, setActiveLinkWidth] = useState(0);

    const { isAuthenticated, user } = useAppSelector(state => state.user)

    const dispatch = useAppDispatch();

    useEffect(() => {
        if (lineRef.current) {
            setActiveLinkWidth(lineRef.current.offsetWidth);
        }
    }, [path])

    const goPageAuth = (event: React.MouseEvent<HTMLButtonElement>) => {
        navigation(`/auth`);
    }

    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const logoutProfile = () => {
        setIsOpen(false);
        dispatch(clearUser())
        navigation("/news")
    }

    return (
        <div>
            <div className="header">
                {isAuthenticated ?
                    <div className="header_top">

                        <div className="header_top_family ">
                            <div className="header_top_family_logo">
                                <img src={logoHeaderTopFamily} alt="" />
                            </div>
                        </div>
                        <div className="header_top_message">
                            <div className="header_top_family_logo">
                                <img src={logoHeaderTopMessage} alt="" />
                            </div>
                        </div>

                        <div className="header_top_name">
                            <div ref={dropdownRef} className="dropdown">
                                <button
                                    onClick={() => setIsOpen(!isOpen)}
                                    className="dropdown-trigger"
                                >
                                    {user?.profileName}
                                </button>

                                {isOpen && (
                                    <div className="dropdown-content">
                                        <Link to="/profile" className="dropdown-item">Профиль</Link>
                                        <div onClick={logoutProfile} className="dropdown-item">Выйти из аккаунта</div>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div className="header_top_avatar">
                            {
                                user?.avatar
                                    ?
                                    <img src={user.avatar} alt="" />
                                    :
                                    <img src={avatar} alt="" />
                            }
                        </div>
                    </div>
                    :
                    <div className="header_top">
                        <button onClick={goPageAuth} className="header_top_noAuth-btn">войти</button>
                    </div>}
                <div className="header_content">
                    <div className="header_logo">
                        <img src={logoSteam} alt="logo"></img>
                    </div>
                    <div className="header_navbar">
                        <ul className="header_navbar_list">
                            {
                                isAuthenticated ?
                                    privatRoutesNavbar.map(route => (
                                        <li className="header_navbar_list-item" key={route.path}>
                                            <Link
                                                ref={path === route.path ? lineRef : null}
                                                to={route.path}
                                                className={
                                                    path === route.path ?
                                                        "header_navbar_list-item-active"
                                                        :
                                                        ""
                                                }
                                                style={path === route.path ? { width: activeLinkWidth } : {}}
                                                key={route.path}>
                                                {route.children}</Link>
                                            {
                                                path === route.path &&
                                                <div className="header_navbar_list-item-line"></div>
                                            }
                                        </li>
                                    ))
                                    :
                                    publicRoutesNavbar.map(route => (
                                        <li className="header_navbar_list-item" key={route.path}>
                                            <Link
                                                ref={path === route.path ? lineRef : null}
                                                to={route.path}
                                                className={
                                                    path === route.path ?
                                                        "header_navbar_list-item-active"
                                                        :
                                                        ""
                                                }
                                                style={path === route.path ? { width: activeLinkWidth } : {}}
                                                key={route.path}>
                                                {route.children}</Link>
                                            {
                                                path === route.path &&
                                                <div className="header_navbar_list-item-line"></div>
                                            }
                                        </li>
                                    ))
                            }
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}