import React from "react";
import '../css/ModalRegistration.css'
import '../css/reset.css'
import { click } from "@testing-library/user-event/dist/click";
import { useNavigate } from "react-router-dom";

interface ModalRgistrationPops {
    modalActive: boolean
    setActive: React.Dispatch<React.SetStateAction<boolean>>
}

const ModalRgistration = ({ modalActive, setActive }: ModalRgistrationPops) => {

    const navigate = useNavigate()

    const clickHandler = (event: React.MouseEvent<HTMLDivElement>) => {
        event.stopPropagation();
    }

    const goAuthPage = () => {
        navigate('/auth')
    }

    return (

        <div className={modalActive ? "modal active" : "modal "} onClick={() => setActive(false)}>
            <div className={modalActive ? "modal_content active" : "modal_content"} onClick={clickHandler}>
                <div className="modal_label">
                    Регистрация прошла успешно
                </div>
                <div className="model-btn">
                    <button className="modal_content-btn" onClick={goAuthPage}>Авторизоваться</button>
                </div>
            </div>
        </div>
    )
}

export default ModalRgistration;