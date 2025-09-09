import React from "react";
import { IUser } from "../../models/IUser";
import { supabase } from "../supabaseClient";

class UserTable {

    async setUserTable(userData: IUser) {
        try {
            const { data, error } = await supabase.from('users')
                .insert([
                    {
                        //                        id: userData.id,
                        registrationData: userData.registrationData,
                        profileName: userData.profileName,
                        admin: userData.admin,
                        realName: userData.realName,
                        description: userData.description,
                        email: userData.email,
                        login: userData.login,
                        password: userData.password,
                        country: userData.country,
                        theme: userData.theme
                    }
                ]
                ).select()
            console.log(data)
        } catch (error) {
            return error
        }
    }
}

export const userTableEditor = new UserTable()