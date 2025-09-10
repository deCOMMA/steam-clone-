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

    async updateUserProfile(userId: string, updates: Partial<IUserSupabase>) {
        // Важно! Обновляем запись в таблице 'users', а не в метаданных auth
        const { data, error } = await supabase
            .from('users') // Убедитесь, что ваша таблица называется именно 'users'
            .update(updates)
            .eq('id', userId) // Важно: обновляем запись по ID
            .select() // Возвращаем обновленную запись


        if (error) {
            throw new Error(error.message);
        }

        return data; // Возвращаем обновленные данные пользователя
    }

    async transformUser(supabaseUser: any): Promise<IUserSupabase> {
        try {
            // Сначала пытаемся получить данные из вашей таблицы users
            const { data: userData, error } = await supabase
                .from('users')
                .select('*')
                .eq('id', supabaseUser.id)
                .single();

            if (error) {
                console.warn('User not found in custom table, using auth data:', error);
                // Если нет данных в вашей таблице, используем данные из auth
                return {
                    id: supabaseUser.id,
                    user_id: supabaseUser.id,
                    email: supabaseUser.email,
                    login: supabaseUser.user_metadata?.login || '',
                    profileName: supabaseUser.user_metadata?.profileName || '',
                    realName: supabaseUser.user_metadata?.realName || null,
                    description: supabaseUser.user_metadata?.description || null,
                    registrationData: supabaseUser.user_metadata?.registrationData || null,
                    country: supabaseUser.user_metadata?.country || null,
                    avatar: supabaseUser.user_metadata?.avatar || null,
                    theme: supabaseUser.user_metadata?.theme || null,
                    admin: supabaseUser.user_metadata?.admin || false
                };
            }

            // Если есть данные в вашей таблице, используем их
            return {
                id: userData.id,
                user_id: userData.user_id || userData.id,
                email: userData.email,
                login: userData.login,
                profileName: userData.profileName,
                realName: userData.realName,
                description: userData.description,
                registrationData: userData.registrationData,
                country: userData.country,
                avatar: userData.avatar,
                theme: userData.theme,
                admin: userData.admin
            };
        } catch (error) {
            console.error('Error transforming user:', error);
            throw error;
        }
    }
}

export const userSupabaseServic = new userSupabaseService();