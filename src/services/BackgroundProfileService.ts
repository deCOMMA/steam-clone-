import React from "react";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { IBackgroundProfile } from "../models/IBAckgroundProfile";


export const backgroundProfileAPI = createApi({
    reducerPath: 'backgroundProfile',
    baseQuery: fetchBaseQuery({ baseUrl: `https://4af0c94b7a0ebd55.mokky.dev` }),
    tagTypes: [`BackgroundProfile`],
    endpoints: (build) => ({
        postBackground: build.mutation<IBackgroundProfile, IBackgroundProfile>({
            query: (data) => {
                const token = localStorage.getItem('token');
                return {
                    url: `backgrounds`,
                    method: `POST`,
                    body: data,
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                }
            },
            invalidatesTags: [`BackgroundProfile`]
        }),
        getUser: build.mutation<IBackgroundProfile, IBackgroundProfile>({
            query: (data) => {
                const token = localStorage.getItem('token');
                return {
                    url: `backgrounds`,
                    method: `GET`,
                    body: data,
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                }
            },
            invalidatesTags: [`BackgroundProfile`]
        })
    })
})