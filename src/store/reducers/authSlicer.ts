import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { IUser, IUserSupabase } from "../../models/IUser";
import { Session } from "inspector";
import { stat } from "fs";

interface AuthState {
    isAuthenticated: boolean;
    user: IUserSupabase | null;
    isLoading: boolean;
    error: string | null;
}

const initialState: AuthState = {
    isAuthenticated: false,
    user: null,
    isLoading: false,
    error: null,
};

export const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setUser: (state, action: PayloadAction<IUserSupabase>) => {
            state.isAuthenticated = true;
            state.user = action.payload;
            state.isLoading = false;
            state.error = null;
        },

        clearUser: (state) => {
            state.isAuthenticated = false;
            state.user = null;
            state.isLoading = false;
            state.error = null;
        },

        updateUser: (state, action: PayloadAction<Partial<IUserSupabase>>) => {
            if (state.user) {
                state.user = { ...state.user, ...action.payload };
            }
        },

        setLoading: (state, action: PayloadAction<boolean>) => {
            state.isLoading = action.payload;
        },

        setError: (state, action: PayloadAction<string | null>) => {
            state.error = action.payload;
            state.isLoading = false;
        },

        clearError: (state) => {
            state.error = null;
        }
    },
});

export const {
    setUser,
    clearUser,
    updateUser,
    setLoading,
    setError,
    clearError,
} = authSlice.actions;

export default authSlice.reducer;

