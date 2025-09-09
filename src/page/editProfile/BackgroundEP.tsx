import React from "react";
import { useAppSelector } from "../../hooks/redux";
import HeaderEP from "../../components/editProfile/HeaderEP";
import NavigateEP from "../../components/editProfile/NavigateEP";
import avatar from "../../assets/images/ava_newUser.jpg"
import "../../css/EditProfile.css"
import "../../css/editProfile/bacgroundEP.css"

const BackgroundEP = () => {
    const { user } = useAppSelector(select => select.user)
    return (
        <div className="edit">
            <div className="edit_content">
                <HeaderEP avatarUser={user?.avatar ? user?.avatar : avatar} profileName={user?.profileName} />
                <div className="edit_main">
                    <NavigateEP></NavigateEP>
                    <div className="edit_general">
                        <div className="backgroundEP_largeText">
                            Фон профиля
                        </div>
                        <span className="backgroundEP_span">Выберите фон,который будет отображаться на странице вашего профиля.</span>
                    </div>
                </div>
                <div className="backgroundEP_demo">
                    <div className="backgroundEP_demo_back">
                        <div className="backgroundEP_demo_miniprof">

                        </div>
                    </div>
                </div>
                <div className="backgroundEP_blockBtn">
                    <button className="backgroundEP_block-btn cancel">Отмена</button>
                    <button className="backgroundEP_block-btn" type="submit">Сохранить</button>
                </div>
            </div>
        </div>
    )
}

export default BackgroundEP;