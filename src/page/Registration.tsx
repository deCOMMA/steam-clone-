import React, { useEffect, useRef, useState } from "react";
import { userApi } from "../services/UserService";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { IUser } from "../models/IUser";
import { countries } from "../assets/sth/countries";
import { useForm } from "react-hook-form";
import ModalRgistration from "../components/ModalRegistration";

import "../css/Registration.css"
import "../css/reset.css"
import { combineSlices } from "@reduxjs/toolkit";
import { userTableEditor } from "../supabase/tableInteraction/userTable";

interface ReqestUser {
    email: string,
    password: string,
    login: string,
    country: string,
}

export default function Registration() {

    const [modalActive, setModalActive] = useState(false);

    const [createUser, { error, isLoading }] = userApi.useRegistrationMutation();
    const { isAuthenticated, user } = useAppSelector(state => state.user)
    const dispatch = useAppDispatch()
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<ReqestUser>({
        mode: "onChange",
    });

    const onSubmit = async (data: ReqestUser) => {
        if (isSubmitting) return;
        setIsSubmitting(true);
        try {
            const response = await createUser(data).unwrap();

            if (response.user) {
                const userData: IUser = {
                    id: response.user.id,
                    email: data.email,
                    login: data.login,
                    password: data.password,
                    profileName: data.login,
                    realName: null,
                    description: null,
                    registrationData: new Date().toISOString(),
                    admin: false,
                    country: data.country,
                    theme: null,
                    avatar: null,
                };

                try {
                    const responce = await userTableEditor.setUserTable(userData);
                    console.log(responce)
                    setModalActive(true);

                } catch (e: any) {
                    console.log("userTableEditor.setUserTable: " + e.message)
                }
            }
        } catch (error) {
            console.error('Registration failed:', error);
        } finally {
            setIsSubmitting(false);
        }
    };
    return (
        <div className="reg">
            <ModalRgistration modalActive={modalActive} setActive={setModalActive}></ModalRgistration>
            <div className="reg_content">
                <form onSubmit={handleSubmit(onSubmit)}>
                    <label className="reg_title">СОЗДАЙТЕ СВОЙ АККАУНТ</label >
                    <div className="reg_blockInput">
                        <label htmlFor="inputEmail" className="reg_blockInput-text">Адресс электронной почты</label>
                        <input
                            {...register("email", {
                                required: `Поле email обязательное`,
                                pattern: {
                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                    message: "Некорректный email",
                                }
                            })}
                            id="inputEmail"
                            className="reg_blockInput-input"
                            type="email"
                            name="email"
                        />
                        {errors.email && <p className="errorMessage">{errors.email.message}</p>}
                    </div>
                    <div className="reg_blockInput">
                        <label htmlFor="inputLogin" className="reg_blockInput-text">Логин</label >
                        <input
                            {...register("login", {
                                required: `Поле логин обязательное`,
                                minLength: {
                                    value: 4,
                                    message: 'Минимальная длинна 4 символа'
                                }
                            })}
                            id="inputLogin"
                            className="reg_blockInput-input"
                            type="text"
                            name="login"
                        />
                        {errors.login && <p className="errorMessage">{errors.login.message}</p>}
                    </div>
                    <div className="reg_blockInput">
                        <label htmlFor="inputPassword" className="reg_blockInput-text">Пароль</label >
                        <input
                            {...register("password", {
                                required: `Поле пароль обязательное`,
                                minLength: {
                                    value: 6,
                                    message: `Минимальная длинна пароля 6 символа`,
                                }
                            })}
                            id="inputPassword"
                            className="reg_blockInput-input"
                            type="password"
                            name="password"
                        />
                        {errors.password && <p className="errorMessage">{errors.password.message}</p>}
                    </div>
                    <div>
                        <label htmlFor="selectCoubtry" className="reg_blockInput-text">Город</label>
                        <select
                            {...register("country", {

                            })}
                            id="selectCoubtry"
                            className="reg_select">
                            {
                                countries.map((country: { name: string }) => (
                                    <option
                                        key={country.name}
                                        value={country.name}
                                    >
                                        {country.name}
                                    </option>
                                ))
                            }
                        </select>
                    </div>
                    {error && (
                        <div className="errorMessage">
                            {"Ошибка регистрации"}
                        </div>
                    )}
                    <div>
                        <button type="submit" className="reg_block-btn"
                            disabled={isSubmitting || isLoading}>{isSubmitting ? "Создание..." : "Создать аккаунт"}</button>
                    </div>
                </form>
            </div>
        </div>
    )
}