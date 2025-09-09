import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import HeaderEP from "../../components/editProfile/HeaderEP";
import NavigateEP from "../../components/editProfile/NavigateEP";
import avatar from "../../assets/images/ava_newUser.jpg"
import "../../css/EditProfile.css"
import { useForm } from "react-hook-form";
import "../../css/editProfile/generalEP.css"
import { countries } from "../../assets/sth/countries";
import { IUser } from "../../models/IUser";
import { isRouteErrorResponse } from "react-router-dom";
import { userApi } from "../../services/UserService";
import { authSlice } from "../../store/reducers/authSlicer";

const GeneralEP = () => {

    const dispatch = useAppDispatch()
    const [edit, { error, isLoading }] = userApi.useEditGeneralProfileMutation();
    const { user } = useAppSelector(select => select.user)
    const { register, formState: { errors }, reset, handleSubmit } = useForm<IUser>({
        mode: "onChange",
    });

    useEffect(() => {
        reset({
            profileName: user?.profileName,
            realName: user?.realName,
            description: user?.description,
            country: user?.country,
        })
    }, [user, reset])

    const resetHandler = (event: React.MouseEvent<HTMLButtonElement>) => {
        reset({
            profileName: user?.profileName,
            realName: user?.realName,
            description: user?.description,
            country: user?.country,
        })
    }

    // const onSubmit = async (data: IUser) => {
    //     try {
    //         if (user?.id) {
    //             const response = await edit({ id: user?.id, userData: data }).unwrap();
    //             dispatch(authSlice.actions.patchUser(response));
    //         }
    //     } catch (e) {
    //         console.log('Error updating profile:', e);
    //     }
    // }

    return (
        <div className="edit">
            <div className="edit_content">
                <HeaderEP avatarUser={user?.avatar ? user?.avatar : avatar} profileName={user?.profileName} />
                <div className="edit_main">
                    <NavigateEP></NavigateEP>
                    <div className="edit_general">
                        <div className="generalEP_largeText">
                            Общая
                        </div>
                        <span className="generalEP_span">Укажите имя и данные своего профиля. Дополнительная информация, например, ваше настоящее имя, поможет друзьям найти вас в сообществе Steam.</span>
                        <span className="generalEP_span">Ваше имя профиля и аватар представляют вас в Steam и должны быть подходящими для любой аудитории.</span>
                        <form /*onSubmit={handleSubmit(onSubmit)}*/>
                            <div className="generalEP_mediumText">
                                ОБЩИЙ
                            </div>
                            <div className="generalEP_line"></div>
                            <div className="generalEP_block">
                                <label htmlFor="labelLog" className="generalEP_label">ИМЯ ПРОФИЛЯ</label>
                                <input
                                    id="labelLog"
                                    className="generalEP_input"
                                    {...register("profileName", {

                                    })}
                                ></input>
                                <label htmlFor="labelName" className="generalEP_label">НАСТОЯЩЕЕ ИМЯ</label>
                                <input
                                    id="labelName"
                                    className="generalEP_input"
                                    {...register("realName", {

                                    })}
                                ></input>
                            </div>
                            <div className="generalEP_mediumText">
                                РАСПОЛОЖЕНИЕ
                            </div>
                            <div className="generalEP_line"></div>
                            <div className="generalEP_block">
                                <label htmlFor="labelCountry" className="generalEP_label">СТРАНА</label>
                                <select
                                    {...register("country", {

                                    })}
                                    className="generalEP_select"
                                    id="labelCountry">
                                    {
                                        countries.map(country => (
                                            <option key={country.name}
                                                selected={country.name === user?.country}
                                            >{country.name}</option>
                                        ))

                                    }
                                </select>
                            </div>
                            <div className="generalEP_mediumText">
                                КРАТКОЕ СОДЕЖРАНИЕ
                            </div>
                            <div className="generalEP_line"></div>
                            <div className="generalEP_block">
                                <textarea className="generalEP_textarea"
                                    {...register("description", {

                                    })}
                                ></textarea>
                            </div>
                            <div className="generalEP_blockBtn">
                                <button onClick={resetHandler} className="generalEP_block-btn cancel">Отмена</button>
                                <button className="generalEP_block-btn" type="submit">Сохранить</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default GeneralEP;