import api from "./api";

// ==========================================
// Get All Admins
// ==========================================

export const getAdmins = async () => {

    const response = await api.get("/admins");

    return response.data;

};


// ==========================================
// Add Admin
// ==========================================

export const addAdmin = async (admin) => {

    const response = await api.post(

        "/admins",

        admin

    );

    return response.data;

};


// ==========================================
// Update Admin
// ==========================================

export const updateAdmin = async (

    id,

    admin

) => {

    const response = await api.put(

        `/admins/${id}`,

        admin

    );

    return response.data;

};


// ==========================================
// Delete Admin
// ==========================================

export const deleteAdmin = async (id) => {

    const response = await api.delete(

        `/admins/${id}`

    );

    return response.data;

};