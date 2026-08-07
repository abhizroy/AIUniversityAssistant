import { useRef } from "react";

import { uploadDocument } from "../../services/documentService";

import "./DocumentUpload.css";

function DocumentUpload({

    onUploaded

}) {

    const inputRef = useRef(null);

    const handleFile = async (event) => {

        const file = event.target.files[0];

        if (!file) return;

        try {

            const document = await uploadDocument(file);

            onUploaded(document);

            alert("Document uploaded successfully.");

        }

        catch (error) {

            console.error(error);

            alert("Upload failed.");

        }

    };

    return (

        <>

            <button

                className="attach-btn"

                onClick={() => inputRef.current.click()}
                title="Attach Document"
            >

                📎

            </button>

            <input

                ref={inputRef}

                type="file"

                accept=".pdf,.docx,.txt"

                hidden

                onChange={handleFile}

            />

        </>

    );

}

export default DocumentUpload;