import React, { useEffect } from "react";
import { supabase } from "../supabase/supabaseClient";
import { clearUser, setLoading, setUser } from "../store/reducers/authSlicer";
import { userApi } from "../services/UserService";
import { useAppDispatch } from "../hooks/redux";

const AuthComponent = ({ children }: { children: React.ReactNode }) => {

    const dispatch = useAppDispatch();
    const { data: userData, error, isLoading, refetch } = userApi.useGetCurrentuserQuery()

    useEffect(() => {
        if (userData) {
            dispatch(setUser(userData));
            console.log("User data loaded:", userData);
        } else if (error) {
            console.error("Error loading user:", error);
            dispatch(clearUser());
        }
    }, [userData, error, dispatch]);

    useEffect(() => {
        dispatch(setLoading(true));

        const checkSession = async () => {
            try {
                const { data: { session } } = await supabase.auth.getSession();
                if (session) {
                    refetch();
                } else {
                    dispatch(clearUser());
                }
            } catch (error) {
                console.error("Session check error:", error);
                dispatch(clearUser());
            } finally {
                dispatch(setLoading(false));
            }
        };

        checkSession();

        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            async (event, session) => {
                // console.log("Auth state changed:", event);

                if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED') {
                    refetch();
                } else if (event === 'SIGNED_OUT') {
                    dispatch(clearUser());
                }
            }
        );

        return () => {
            subscription.unsubscribe();
        };
    }, [dispatch, refetch]);

    return (
        <div>
            {children}
        </div>
    )
}

export default AuthComponent;