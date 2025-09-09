import React, { useEffect, useMemo, useState } from "react";
import "../css/Profile.css";
import "../css/reset.css";
import avatar from "../assets/images/ava_newUser.jpg"
import { useAppSelector } from "../hooks/redux";
import { useNavigate } from "react-router-dom";

const Profile = () => {

    const { isAuthenticated, user } = useAppSelector(state => state.user)

    const navigate = useNavigate()

    const goEditProfilePage = () => {
        navigate('/editProfile/general')
    }

    return (
        <div className="wrapper" >
            <div className="background"></div>
            <div className="container" data-theme={user?.theme}>
                <div className="profile">
                    <div className="profile_avatar">
                        <div className="profile_avatar-img">
                            {user?.avatar ?

                                <img src={user?.avatar} alt="" /> :
                                <img src={avatar} alt="" />
                            }
                        </div>
                    </div>
                    <div className="profile_description">
                        <div className="profile_description-name">{user?.profileName}</div>
                        <div className="profile_description-secondName">
                            <span className="profile_description-secondName-name">{user?.realName}</span>
                            <span className="profile_description-secondName-location">  {user?.country}</span>
                        </div>
                        <div className="profile_description-description">{user?.description}</div>
                    </div>
                    <div className="profile_settings">
                        <div className="profile_settings-edit">
                            <button onClick={goEditProfilePage} className="profile_settings-edit-btn">Редактирвоать</button>
                        </div>
                    </div>
                </div>
                <div className="main">main</div>
                <div className="aside">
                    <div className="aside_content">
                        <div className="aside_content_profile">
                            <ul className="aside_content_profile-list">
                                <li className="aside_content_profile-item">
                                    <a className="aside_content_profile-link"></a>
                                </li>
                                <li className="aside_content_profile-item">
                                    <a className="aside_content_profile-link"></a>
                                </li>
                            </ul>
                        </div>
                        <div className="aside_content_group">
                            <div>Группы</div>
                        </div>
                        <div className="aside_content_friend">
                            <div>Друзья</div>
                        </div>
                    </div>
                </div>
            </div>


        </div>
    )
}


export default Profile;