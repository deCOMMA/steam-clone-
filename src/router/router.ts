import Profile from "../page/Profile"
import Shop from "../page/Shop"
import Communities from "../page/Communities"
import Library from "../page/Library"
import News from "../page/News"
import Auth from "../page/Auth"
import Registration from "../page/Registration"
import ErrorPage from "../page/Error"
import GeneralEP from "../page/editProfile/GeneralEP"
import AvatarEP from "../page/editProfile/AvatarEP"
import BackgroundEP from "../page/editProfile/BackgroundEP"
import ThemeEP from "../page/editProfile/ThemeEP"

// НАВИГАЦИЯ ГЛАВНАЯ
export const publicRoutesNavbar = [
    { path: '/shop', component: Shop, children: "МАГАЗИН" },
    { path: '/library', component: Library, children: "БИБЛИОТЕКА" },
    { path: '/communities', component: Communities, children: "СООБЩЕСТВА" },
    { path: '/news', component: News, children: "НОВОСТИ" },
]
export const privatRoutesNavbar = [
    { path: '/shop', component: Shop, children: "МАГАЗИН" },
    { path: '/library', component: Library, children: "БИБЛИОТЕКА" },
    { path: '/communities', component: Communities, children: "СООБЩЕСТВА" },
    { path: '/profile', component: Profile, children: "ПРОФИЛЬ" },
]
// НАВИГАЦИЯ РЕДАКТИРОВАНИЕ ПРОФИЛЯ
export const routeEditProfile = [
    { path: '/editProfile/general', component: GeneralEP, children: "Главная" },
    { path: '/editProfile/avatar', component: AvatarEP, children: "Аватар" },
    { path: '/editProfile/background', component: BackgroundEP, children: "Задний фон профиля" },
    { path: '/editProfile/theme', component: ThemeEP, children: "Тема" },
]
// ГЛАВНЫЕ 
export const routePrivat = [
    { path: '/shop', component: Shop, children: "МАГАЗИН" },
    { path: '/library', component: Library, children: "БИБЛИОТЕКА" },
    { path: '/communities', component: Communities, children: "СООБЩЕСТВА" },
    { path: '/news', component: News, children: "НОВОСТИ" },
    { path: '/profile', component: Profile, children: "ПРОФИЛЬ" },
    { path: '/auth', component: Auth, children: "АВТОРИЗАЦИЯ" },
    { path: '/registration', component: Registration, children: "РЕГИСТРАЦИЯ" },
    { path: '/editProfile/general', component: GeneralEP, children: "GENERAL" },
    { path: '/editProfile/avatar', component: AvatarEP, children: "AVATAR" },
    { path: '/editProfile/background', component: BackgroundEP, children: "BACKGROUND" },
    { path: '/editProfile/theme', component: ThemeEP, children: "THEME" },
    { path: `/*`, component: ErrorPage, children: "ОШИБКА" },
]
export const routePublic = [
    { path: '/shop', component: Shop, children: "МАГАЗИН" },
    { path: '/library', component: Library, children: "БИБЛИОТЕКА" },
    { path: '/communities', component: Communities, children: "СООБЩЕСТВА" },
    { path: '/news', component: News, children: "НОВОСТИ" },
    { path: '/auth', component: Auth, children: "АВТОРИЗАЦИЯ" },
    { path: '/registration', component: Registration, children: "РЕГИСТРАЦИЯ" },
    { path: `/*`, component: ErrorPage, children: "ОШИБКА" },
]
