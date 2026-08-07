import "./SelectedDocument.css";

function SelectedDocument({

    documents,

    onRemove

}) {

    if (!documents || documents.length === 0) {

        return null;

    }

    return (

        <div className="selected-documents">

            {

                documents.map((document) => (

                    <div
                        key={document.id}
                        className="document-chip"
                    >

                        <span className="document-name">

                            📄 {document.filename}

                        </span>

                        <button
                            type="button"
                            className="remove-document"
                            onClick={() => onRemove(document.id)}
                            title="Remove Document"
                        >

                            ✕

                        </button>

                    </div>

                ))

            }

        </div>

    );

}

export default SelectedDocument;