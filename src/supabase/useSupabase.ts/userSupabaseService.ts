import React from "react";
import { supabase } from "../supabaseClient";
import { IUser } from "../../models/IUser";
import { IUserSupabase } from "../../models/IUser";


interface ReqestUserAuth {
    email: string,
    password: string,
}

interface ReqestUser {
    email: string,
    password: string,
    login: string,
    country: string,
}

class userSupabaseService {

    async getSession() {
        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;
        return data.session;
    }

    async registrationSignUp(user: ReqestUser) {
        try {
            const { data, error } = await supabase.auth.signUp({
                email: user.email,
                password: user.password,
                options: {
                    data: {
                        profileName: user.login,
                        login: user.login,
                        registrationData: new Date(),
                        country: user.country
                    }
                }
            });

            if (error) {
                throw new Error(error.message);
            }

            return data;

        } catch (error) {
            console.error('Registration error:', error);
            throw error;
        }
    }

    async authSignIn(user: ReqestUserAuth) {
        const { data, error } = await supabase.auth.signInWithPassword({
            email: user.email,
            password: user.password
        })

        if (error) { throw new Error(error.message) }
        return data.session.user
    }

    async SignOut() {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
    }

    transformUser(supabaseUser: any): IUserSupabase {
        return {
            id: supabaseUser.id,
            email: supabaseUser.email,
            login: supabaseUser.user_metadata?.login || '',
            profileName: supabaseUser.user_metadata?.profileName || '',
            realName: supabaseUser.user_metadata?.realName || null,
            description: supabaseUser.user_metadata?.description || null,
            registrationData: supabaseUser.user_metadata?.registrationData
                ? supabaseUser.user_metadata.registrationData
                : null,
            country: supabaseUser.user_metadata?.country || null,
            avatar: supabaseUser.user_metadata?.avatar || null,
            theme: supabaseUser.user_metadata?.theme || null,
            admin: supabaseUser.user_metadata?.admin || false
        };
    }
}

export const userSupabaseServic = new userSupabaseService();