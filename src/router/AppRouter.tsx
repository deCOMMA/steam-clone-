import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { routePublic, routePrivat } from "./router";
import { useAppDispatch, useAppSelector } from "../hooks/redux";
import { supabase } from "../supabase/supabaseClient";
import { setUser, clearUser, setLoading } from "../store/reducers/authSlicer";
import { userApi } from "../services/UserService";

export default function AppRouter() {
    const { isAuthenticated } = useAppSelector(select => select.user)

    return (
        <div>
            <Routes>
                {isAuthenticated ?
                    routePrivat.map(router => (
                        <Route
                            Component={router.component}
                            path={router.path}
                            key={router.path}
                        />
                    ))
                    :
                    routePublic.map(router => (
                        <Route
                            Component={router.component}
                            path={router.path}
                            key={router.path}
                        />
                    ))}
            </Routes>
        </div>
    );
}