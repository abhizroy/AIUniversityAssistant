import api from "./api";

// ==========================================
// Upload Single Document
// ==========================================

export const uploadDocument = async (file) => {

    const formData = new FormData();

    formData.append("file", file);

    const response = await api.post(

        "/document/upload",

        formData,

        {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        }

    );

    return response.data;

};


// ==========================================
// Upload Multiple Documents
// ==========================================

export const uploadDocuments = async (files) => {

    const uploadedDocuments = [];

    for (const file of files) {

        const document = await uploadDocument(file);

        uploadedDocuments.push(document);

    }

    return uploadedDocuments;

};


// ==========================================
// Get All Uploaded Documents
// ==========================================

export const getDocuments = async () => {

    const response = await api.get("/document");

    return response.data;

};


// ==========================================
// Ask Question Using Selected Documents
// ==========================================

export const askDocument = async (

    documentIds,

    question

) => {

    const response = await api.post(

        "/document-chat/ask",

        {

            document_ids: documentIds,

            question

        }

    );

    return response.data;

};