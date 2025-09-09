import React, { useEffect, useRef, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import HeaderEP from "../../components/editProfile/HeaderEP";
import NavigateEP from "../../components/editProfile/NavigateEP";
import avatar from "../../assets/images/ava_newUser.jpg"
import "../../css/EditProfile.css"
import "../../css/editProfile/avatarEP.css"
import { IUser } from "../../models/IUser";
import { userApi } from "../../services/UserService";
import { authSlice } from "../../store/reducers/authSlicer";
import { useForm } from "react-hook-form";

const AvatarEP = () => {

    const { user } = useAppSelector(select => select.user)
    const inputRef = useRef<HTMLInputElement>(null)
    const [fileSelected, setSelectedFile] = useState<boolean>(false);
    const [edit, { isLoading, error }] = userApi.useEditAvatarProfileMutation()
    const dispatch = useAppDispatch();

    const handlerReset = () => {
        if (inputRef.current && inputRef.current.files!.length > 0) {
            inputRef.current.value = '';
            setSelectedFile(false);
        }
    }

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (inputRef.current && inputRef.current.files!.length > 0) {
            const file = inputRef.current!.files; // files, а не file
            setSelectedFile(true);
        }
    }

    // const onClickHandlerUpdate = async () => {
    //     if (inputRef.current?.files && inputRef.current.files[0]) {
    //         try {
    //             if (user?.id) {
    //                 const updatedUser: IUser = {
    //                     ...user,
    //                     avatar: URL.createObjectURL(inputRef.current!.files![0])
    //                 };
    //                 const response = await edit({ id: user?.id, userAvatar: updatedUser }).unwrap();
    //                 dispatch(authSlice.actions.patchUser(response));
    //             }
    //         } catch (e) {
    //             console.log('Error updating profile:', e);
    //         }
    //     }
    // }


    return (
        <div className="edit">
            <div className="edit_content">
                <HeaderEP avatarUser={user?.avatar ? user?.avatar : avatar} profileName={user?.profileName} />
                <div className="edit_main">
                    <NavigateEP></NavigateEP>
                    <div className="edit_general">
                        <div className="avatarEP_largeText">
                            Аватар
                        </div>
                        <span className="avatarEP_span">Выберите изображение для своего аватара.</span>
                        <div className="avatarEP_avablock">
                            {!fileSelected ? user?.avatar
                                ?
                                <div className="avatarEP_avablock-ava">
                                    <div>
                                        <img className="avatarEP_avablock_large" src={user?.avatar} alt="" />
                                        <span className="avatarEP_avablock-text">184 пикселя</span>
                                    </div>
                                    <div>
                                        <img className="avatarEP_avablock_medium" src={user?.avatar} alt="" />
                                        <span className="avatarEP_avablock-text">64 пикселя</span>
                                    </div>
                                    <div>
                                        <img className="avatarEP_avablock_small" src={user?.avatar} alt="" />
                                        <span className="avatarEP_avablock-text">32 пикселя</span>
                                    </div>
                                </div>
                                :
                                <div className="avatarEP_avablock-ava">
                                    <div>
                                        <img className="avatarEP_avablock_large" src={avatar} alt="" />
                                        <span className="avatarEP_avablock-text">184 пикселя</span>
                                    </div>
                                    <div>
                                        <img className="avatarEP_avablock_medium" src={avatar} alt="" />
                                        <span className="avatarEP_avablock-text">64 пикселя</span>
                                    </div>
                                    <div>
                                        <img className="avatarEP_avablock_small" src={avatar} alt="" />
                                        <span className="avatarEP_avablock-text">32 пикселя</span>
                                    </div>
                                </div>
                                :
                                fileSelected && inputRef.current?.files && inputRef.current.files[0] && (<div className="avatarEP_avablock-ava">
                                    <div>
                                        <img className="avatarEP_avablock_large" src={URL.createObjectURL(inputRef.current.files[0])} alt="" />
                                        <span className="avatarEP_avablock-text">184 пикселя</span>
                                    </div>
                                    <div>
                                        <img className="avatarEP_avablock_medium" src={URL.createObjectURL(inputRef.current.files[0])} alt="" />
                                        <span className="avatarEP_avablock-text">64 пикселя</span>
                                    </div>
                                    <div>
                                        <img className="avatarEP_avablock_small" src={URL.createObjectURL(inputRef.current.files[0])} alt="" />
                                        <span className="avatarEP_avablock-text">32 пикселя</span>
                                    </div>
                                </div>)
                            }

                            <div className="avatarEP_avablock_download">
                                <label htmlFor="avatarInput" className="custom-file-button cancel">
                                    Загрузите свой аватар
                                </label>
                                <input
                                    ref={inputRef}
                                    type="file"
                                    id="avatarInput"
                                    className="avatarEP_block-input"
                                    onChange={handleFileChange}
                                ></input>
                                <span className="avatarEP_span">Загрузите файл с вашего устройства. Изображение должно быть квадратным, размером не менее 184 x 184 пикселей.</span>
                            </div>
                        </div>
                        {fileSelected && inputRef.current?.files && inputRef.current.files[0] && (
                            <div className="selectedAva">
                                <div className="selectedAva-img">
                                    <img

                                        src={URL.createObjectURL(inputRef.current.files[0])}
                                    />
                                </div>
                            </div>
                        )}
                        <div className="avatarEP_blockBtn">
                            <button onClick={handlerReset} className="avatarEP_block-btn cancel">Отмена</button>
                            <button /*onClick={onClickHandlerUpdate}*/ className="avatarEP_block-btn" type="submit">Сохранить</button>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default AvatarEP;