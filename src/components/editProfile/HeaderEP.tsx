import React from "react";
import { Link, useNavigate } from "react-router-dom";
import avatar from "../../assets/images/ava_newUser.jpg"
interface HeaderEPProps {
    profileName?: string | null;
    avatarUser: string;
}

const HeaderEP = ({ profileName, avatarUser }: HeaderEPProps) => {

    const navigate = useNavigate();

    const goProfile = () => {
        navigate("/profile")
    }

    return (
        <div>
            <div className="edit_top">
                <div className="edit_top_ava">
                    {avatarUser ?

                        <img src={avatarUser} alt="" /> :
                        <img src={avatar} alt="" />
                    }
                </div>
                <span onClick={goProfile} className="edit_top-name">
                    {profileName}
                </span>
                <span className="edit_top-text">
                    Редактирование профиля
                </span>
            </div>
            <div className="edit-link">
                <Link to="/profile">Вернуться в ваш профиль</Link>
            </div>
        </div>
    )
}

export default HeaderEP
