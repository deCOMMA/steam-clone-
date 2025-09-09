import React, { useState } from "react";
import { useAppSelector } from "../hooks/redux";
import { useForm } from "react-hook-form";
import { IBackgroundProfile } from "../models/IBAckgroundProfile";
import axios from "axios";
import CreateBackground from "../components/shop/CreateBackground";

interface FavoriteBackground {
    user_id: number;
    background_id: number;
    choise: boolean;
    background?: {
        id: number;
        name: string;
        nameGame: string;
    };
}

export default function Shop() {

    const [favorites, setFavorites] = useState<FavoriteBackground[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const { user } = useAppSelector(state => state.user)





    const getData = async () => {
        try {
            setLoading(true);
            setError(null);

            const response = await axios.get(`https://4af0c94b7a0ebd55.mokky.dev/favoriteBackgrounds`, {
                params: {
                    user_id: user!.id
                }
            });
            console.log(response)

            const favoritesWithBackgrounds = await Promise.all(
                response.data.map(async (fav: FavoriteBackground) => {
                    try {

                        const bgResponse = await axios.get(`https://4af0c94b7a0ebd55.mokky.dev/backgrounds/${fav.background_id}`);
                        return {
                            ...fav,
                            background: bgResponse.data
                        };
                    } catch (bgError) {
                        console.error('Ошибка при получении фона:', bgError);
                        return fav;
                    }
                })
            );

            setFavorites(favoritesWithBackgrounds);
            console.log('Избранное пользователя:', favoritesWithBackgrounds);

        } catch (error) {
            console.error('Ошибка при получении избранного:', error);
            setError('Не удалось загрузить данные');
        } finally {
            setLoading(false);
        }
    }

    return (

        <div>
            <CreateBackground user={user} />
            <button onClick={getData}>test</button>
            shop
        </div>
    )
}