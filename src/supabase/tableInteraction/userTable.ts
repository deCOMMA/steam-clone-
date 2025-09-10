import React from "react";
import { IUser } from "../../models/IUser";
import { supabase } from "../supabaseClient";

class UserTable {

    async setUserTable(userData: IUser) {
        try {
            const { data, error } = await supabase.from('users')
                .insert([
                    {
                        id: userData.id,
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
            if (error) {
                console.error('Supabase error:', error);
                console.error('Error details:', error.details);
                console.error('Error message:', error.message);
                console.error('Error code:', error.code);
                throw error;
            }

            console.log('User inserted successfully:', data);
            return data;
        } catch (error) {
            console.error('Error in setUserTable:', error);
            throw error;
        }
    }
}

export const userTableEditor = new UserTable()