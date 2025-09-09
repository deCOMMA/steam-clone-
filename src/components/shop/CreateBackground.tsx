import React, { useEffect, useRef, useState } from "react";
import { backgroundProfileAPI } from "../../services/BackgroundProfileService";
import axios from "axios";
import { IBackgroundProfile } from "../../models/IBAckgroundProfile";
import { useForm } from "react-hook-form";
import { useAppSelector } from "../../hooks/redux";
import { IUser, IUserSupabase } from "../../models/IUser";

interface CreateBackgroundProps {
    user: IUserSupabase | null
}

const CreateBackground = ({ user }: CreateBackgroundProps) => {

    const inputRef = useRef<HTMLInputElement | null>(null)
    const [fileSelected, setSelectedFile] = useState<boolean>(false);
    const [create, { error, isLoading }] = backgroundProfileAPI.usePostBackgroundMutation()
    const { register, formState, handleSubmit, reset } = useForm<IBackgroundProfile>({
    })


    const onSubmit = async (data: IBackgroundProfile) => {
        if (inputRef.current && inputRef.current.files) {
            try {
                data.user_id = null;
                data.img = URL.createObjectURL(inputRef.current.files[0])
                const responce = await create(data).unwrap()
                console.log(responce)
            } catch (e) {
                console.log('Ошибка : ' + e)
            }
        }
    }
    const changeHandlerFile = () => {
        if (inputRef.current && inputRef.current.files!.length > 0) {
            setSelectedFile(true)
        }
    }

    const resetHandler = (event: React.MouseEvent<HTMLButtonElement>) => {
        if (inputRef.current && inputRef.current.files!.length > 0) {
            inputRef.current.value = '';
            setSelectedFile(false)
        }
        reset({
            name: '',
            nameGame: '',
        })
    }

    return (
        <div>
            {user?.admin
                ?
                <form onSubmit={handleSubmit(onSubmit)}>
                    <div>
                        <label htmlFor="downloadBacground">Загрузить задний фон</label>
                        {
                            fileSelected && inputRef.current && inputRef.current.files &&
                            <div>
                                <img src={URL.createObjectURL(inputRef.current.files[0])}></img>
                            </div>
                        }
                        <input
                            onChange={changeHandlerFile}
                            ref={inputRef}
                            id="downloadBacground"
                            type="file"
                            style={{ display: "none" }} />
                    </div>
                    <div>
                        <label htmlFor="nameBackground">Название</label>
                        <input
                            {...register("name", {
                                required: `Поле name обязательное`
                            })}
                            type="text"
                            id="nameBackground"></input>
                    </div>
                    <div>
                        <label htmlFor="nameGameBackground">Название игры</label>
                        <input
                            {...register("nameGame", {
                                required: `Поле name обязательное`
                            })}
                            id="nameGameBackground"></input>
                    </div>
                    <button onClick={resetHandler}>Отмена</button>
                    <br></br>
                    <button type="submit">Создать</button>
                </form>
                :
                null
            }
        </div>
    )

}

export default CreateBackground;