export const routes = {
    home: "/",
    login: "/login",
    register: "/register",
    profile: "/profile",
    article: (id = ":id") => `/article/${id}`,
    editArticle: (id = ":id") => `/article/${id}/edit`,
};