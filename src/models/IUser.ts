
export interface IUser {
    id: string,
    login: string,
    password: string,
    email: string,
    profileName: string | null,
    realName: string | null,
    description: string | null,
    registrationData: string | null;
    // gameList: number[] | null,
    // friendList: number[] | null,
    // friendRequestList: number[] | null,
    admin: boolean | null,
    country: string | null,
    avatar: string | null,
    theme: string | null,
}

export interface IUserSupabase {
    id: string,
    user_id: string;
    login: string,
    email: string,
    profileName: string | null,
    realName: string | null,
    description: string | null,
    registrationData: string | null;
    admin: boolean | null,
    country: string | null,
    avatar: string | null,
    theme: string | null,
}

export interface ISupabaseUser {
    id: string;
    email: string;
    user_metadata: {
        login: string;
        profileName: string;
        registrationData: string;
        country: string;
    };
}