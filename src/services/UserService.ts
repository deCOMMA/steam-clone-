import { useAppSelector } from '../hooks/redux';
import { IUser, IUserSupabase } from '../models/IUser'
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { userSupabaseServic } from '../supabase/useSupabase.ts/userSupabaseService';

// interface IResponce {
//     accessToken: string,
//     data: IUser
// }

interface ReqestUser {
    email: string,
    password: string,
    login: string,
    country: string,
}

export const userApi = createApi({
    reducerPath: 'userApi',
    baseQuery: fetchBaseQuery({ baseUrl: `/` }),
    tagTypes: [`User`],
    endpoints: (build) => ({
        getCurrentuser: build.query<IUserSupabase, void>({
            queryFn: async () => {
                try {
                    const session = await userSupabaseServic.getSession();
                    if (!session?.user) {
                        return { error: 'No user session' };
                    }

                    const user = userSupabaseServic.transformUser(session.user);
                    return { data: user };
                } catch (error: any) {
                    return { error: error.message };
                }
            },
            providesTags: ['User']
        }),
        registration: build.mutation<any, ReqestUser>({
            queryFn: async (body) => {
                try {
                    const responce = userSupabaseServic.registrationSignUp(body)
                    return { data: responce };
                } catch (error: any) {
                    return { error: error.message };
                }

            },
            invalidatesTags: [`User`]
        }),
        auth: build.mutation<any, IUser>({
            query: (body) => {
                try {
                    const responce = userSupabaseServic.authSignIn(body)
                    return { responce }
                } catch (error: any) {
                    return error.message
                }

            },
            invalidatesTags: [`User`]
        }),
        editGeneralProfile: build.mutation<IUser, { userData: IUser, id: string }>({
            query: ({ userData, id }) => {
                const token = localStorage.getItem('token');
                return {
                    url: `users/${id}`,
                    method: `PATCH`,
                    body: userData,
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                }
            },
            invalidatesTags: [`User`]
        }),
        editAvatarProfile: build.mutation<IUser, { userAvatar: IUser, id: string }>({
            query: ({ userAvatar, id }) => {
                const token = localStorage.getItem('token');
                return {
                    url: `users/${id}`,
                    method: `PATCH`,
                    body: userAvatar,
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                }
            },
            invalidatesTags: [`User`]
        })

    }),
})