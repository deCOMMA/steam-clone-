import { combineReducers, configureStore } from "@reduxjs/toolkit";
import exp from "constants";
import { userApi } from "../services/UserService";
import authReducers from "./reducers/authSlicer";
import { backgroundProfileAPI } from "../services/BackgroundProfileService";


export const rootReducer = combineReducers({
    [userApi.reducerPath]: userApi.reducer,
    user: authReducers,
    [backgroundProfileAPI.reducerPath]: backgroundProfileAPI.reducer,
})

export const setupStore = () => {
    return configureStore({
        reducer: rootReducer,
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware().concat(userApi.middleware).concat(backgroundProfileAPI.middleware)
    })
}

export type RootState = ReturnType<typeof rootReducer>
export type AppStore = ReturnType<typeof setupStore>
export type AppDispatch = AppStore['dispatch']