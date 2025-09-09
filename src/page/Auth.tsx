import React, { useState } from "react";
import { userApi } from "../services/UserService";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { IUser } from "../models/IUser";
import { authSlice, setUser } from "../store/reducers/authSlicer";
import "../css/Auth.css"
import "../css/reset.css"
import avatr from "../assets/images/logoAuth.png"
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { supabase } from "../supabase/supabaseClient";

interface ReqestUserAuth {
    email: string,
    password: string,
}

export default function Auth() {

    const navigate = useNavigate()

    const [authUser, { error, isLoading }] = userApi.useAuthMutation();
    const { isAuthenticated, user } = useAppSelector(state => state.user)
    const dispatch = useAppDispatch();
    const { data: userData, refetch } = userApi.useGetCurrentuserQuery();

    const { register, formState: { errors }, handleSubmit } = useForm<ReqestUserAuth>({
        mode: "onChange",
    })

    const onSubmit = async (data: ReqestUserAuth) => {
        try {
            const userData = await authUser(data)
            if (userData.data) {
                dispatch(setUser(userData.data))
                console.log(userData.data)
            }

            // const userData = userApi.useGetCurrentuserQuery();

            // console.log(userData);
            // if (recponse != undefined) {
            //     dispatch((setUser(recponse.data)))
            // }
        } catch (e) {
            console.error('Ошибка авторизации:', error);
        }
    }

    const goPageReg = () => {
        navigate("/registration")
    }

    if (isAuthenticated) {
        navigate("/profile")
    }

    return (
        <div className="auth">
            <div className="auth_background">
                {isLoading &&
                    <div className="loader_content"></div>
                }
                <div className="auth_content">
                    <div className="auth_sign">Войти</div>
                    <div className="auth_block">
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="auth_block_content">
                                <label htmlFor="labelLogin" className="auth_block-textInput">
                                    Войти по email аккаунта
                                </label>
                                <input
                                    {...register("email", {
                                        required: `Поле email обязательное`,
                                        pattern: {
                                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                            message: "Некорректный email",
                                        }
                                    })}
                                    id="labelLogin"
                                    className="auth_block-input"
                                    name="email"
                                />
                                {errors.email && <p className="errorMessage">{errors.email.message}</p>}
                                {error && <p className="errorMessage">Не верный email или пароль</p>}
                                <label htmlFor="labelPassword" className="auth_block-textInput">
                                    Пароль
                                </label>
                                <input
                                    {...register("password", {
                                        required: `Поле пароль обязательное`,
                                    })}
                                    id="labelPassword"
                                    className="auth_block-input"
                                    name="password"
                                    type="password"
                                />
                                {errors.password && <p className="errorMessage">{errors.password.message}</p>}
                                <div className="auth_block-btn_container">
                                    <div>
                                        <button
                                            type="submit"
                                            className="auth_block-btn"
                                        >Войти</button>
                                    </div>
                                </div>
                            </div>
                        </form>
                        <div className="auth_block_img">
                            <img src={avatr} alt="" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="auth_linkNewAcc">
                <div className="auth_linkNewAcc_create">
                    <div className="auth_linkNewAcc_create-text">
                        <span>Новый Steam аккаунт?</span>
                    </div>
                    <div className="auth_linkNewAcc_create-btn">
                        <button onClick={goPageReg} className="auth_block-btn">Создать аккаунт</button>
                    </div>
                </div>
                <div className="auth_linkNewAcc_description">
                    <div className="auth_linkNewAcc_description-text">Это просто и бесплатно. Откройте для себя тысячи игр, в которые можно играть с миллионами новых друзей.</div>
                    <div className="auth_linkNewAcc_description-link">Узнайте больше о Steam</div>
                </div>
            </div>
        </div >
    )
}