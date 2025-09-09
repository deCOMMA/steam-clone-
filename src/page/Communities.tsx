import React, { useState } from "react";
import { IUser } from "../models/IUser";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { userApi } from "../services/UserService";
import { useSelector } from "react-redux";

export default function Communities() {

    return (
        <div>
            сообщества
            <input></input>
        </div>
    )
}