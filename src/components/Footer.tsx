import React from "react";
import logo from "../assets/images/logo_steam_footer.png"
import "../css/Footer.css"
import "../css/reset.css"

export default function Footer() {


    return (
        <div>
            <div className="footer">
                <div className="footer_content">
                    <div className="line"></div>
                    <div className="footer_info">
                        <div className="footer_info-logo">
                            <img src={logo} alt="" />
                        </div>
                        <div className="footer_info-text">
                            <span>© 2025 Valve Corporation. Все права защищены. Все торговые марки являются собственностью их соответствующих владельцев в США и других странах.</span>
                            <span>VAT included in all prices where applicable.   Privacy Policy   |   Legal   |   Steam Subscriber Agreement   |   Refunds   |   Cookies</span>
                        </div>
                        <div className="footer_info-logo">
                            <img src={logo} alt="" />
                        </div>
                    </div>
                    <div className="footer_nav">
                        <div className="line"></div>
                        <ul className="footer_nav-ul">
                            <li>
                                <a href="">Valve</a>
                            </li>
                            <div>|</div>
                            <li>
                                <a href="">Работа</a>
                            </li>
                            <div>|</div>
                            <li>
                                <a href="">Steamworks</a>
                            </li>
                            <div>|</div>
                            <li>
                                <a href="">Поддержка</a>
                            </li>
                            <div>|</div>
                            <li>
                                <a href="">Steam права</a>
                            </li>
                            <div>|</div>
                            <li>
                                <a href="">Переработка</a>
                            </li>
                            <div>|</div>
                            <li>
                                <a href="">Подарочные карты</a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}