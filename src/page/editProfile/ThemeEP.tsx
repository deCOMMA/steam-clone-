import React, { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import HeaderEP from "../../components/editProfile/HeaderEP";
import NavigateEP from "../../components/editProfile/NavigateEP";
import avatar from "../../assets/images/ava_newUser.jpg"
import { themeProfile } from "../../assets/sth/themeProfile";

import "../../css/EditProfile.css"
import "../../css/editProfile/themeEP.css"
import "../../css/Profile.css"
import { IUser, IUserSupabase } from "../../models/IUser";
import { userApi } from "../../services/UserService";
import { set } from "react-hook-form";
import { authSlice } from "../../store/reducers/authSlicer";

const ThemeEP = () => {
    const { user } = useAppSelector(select => select.user)

    const [choise, setChoise] = useState<string | null>(null)
    const [edit, { error, isLoading }] = userApi.useEditAvatarProfileMutation();
    const dispatch = useAppDispatch()

    useEffect(() => {
        setChoise(user!.theme)
    }, [])

    // const fetchUpdateHandler = async () => {
    //     try {
    //         if (user?.id) {
    //             const userUpdate: IUserSupabase = { ...user, theme: choise };
    //             const recponse = await edit({ id: user.id, userAvatar: userUpdate }).unwrap();
    //             dispatch(authSlice.actions.patchUser(recponse))
    //         }
    //     } catch (e) {
    //         console.log("Error theme: " + e)
    //     }
    // }

    const resetHandler = () => {
        setChoise(user!.theme)
    }

    return (
        <div className="edit">
            <div className="edit_content">
                <HeaderEP avatarUser={user?.avatar ? user?.avatar : avatar} profileName={user?.profileName} />
                <div className="edit_main">
                    <NavigateEP></NavigateEP>
                    <div className="edit_general">
                        <div className="themeEP_largeText">
                            Тема
                        </div>
                        <span className="themeEP_span">Выберите цветовую тему для своей странице.</span>

                        {/* <div className="themeEP_choice">

                        </div> */}
                        <div className="themeEP_demo">
                            {
                                themeProfile.map(theme => (
                                    <figure key={theme.name}>
                                        <div
                                            data-theme={theme.name}
                                            className="themeEP_demo_circle"
                                            onClick={() => { setChoise(theme.name) }}
                                        ></div>
                                        <figcaption className={theme.name === choise
                                            ? "themeEP_demo_circle-text active "
                                            :
                                            "themeEP_demo_circle-text"}>
                                            {theme.description}
                                        </figcaption>
                                    </figure>
                                ))
                            }
                        </div>
                    </div>
                </div>
                <div className="themeEP_blockBtn">
                    <button onClick={resetHandler} className="themeEP_block-btn cancel">Отмена</button>
                    <button /*onClick={fetchUpdateHandler}*/ className="themeEP_block-btn" type="submit">Сохранить</button>
                </div>
            </div>
        </div>
    )
}

export default ThemeEP;