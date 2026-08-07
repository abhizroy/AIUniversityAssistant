import { useEffect, useState } from "react";

import "./AdminModal.css";

function AdminModal({

    open,
    onClose,
    onSave,
    admin

}){

    const [formData,setFormData]=useState({

        name:"",
        email:"",
        password:"",
        confirmPassword:""

    });

    useEffect(()=>{

        if(admin){

            setFormData({

                name:admin.name,

                email:admin.email,

                password:"",

                confirmPassword:""

            });

        }

        else{

            setFormData({

                name:"",
                email:"",
                password:"",
                confirmPassword:""

            });

        }

    },[admin,open]);

    if(!open) return null;

    const handleChange=(e)=>{

        setFormData({

            ...formData,

            [e.target.name]:e.target.value

        });

    };

    const handleSubmit=(e)=>{

        e.preventDefault();

        if(formData.password!==formData.confirmPassword){

            alert("Passwords do not match.");

            return;

        }

        onSave({

            name:formData.name,

            email:formData.email,

            password:formData.password

        });

    };

    return(

        <div className="modal-overlay">

            <div className="admin-modal">

                <h2>

                    {

                        admin

                        ?

                        "Update Administrator"

                        :

                        "Add Administrator"

                    }

                </h2>

                <form onSubmit={handleSubmit}>

                    <label>

                        Full Name

                    </label>

                    <input

                        type="text"

                        name="name"

                        value={formData.name}

                        onChange={handleChange}

                        placeholder="Administrator Name"

                        required

                    />

                    <label>

                        Email Address

                    </label>

                    <input

                        type="email"

                        name="email"

                        value={formData.email}

                        onChange={handleChange}

                        placeholder="admin@email.com"

                        required

                    />

                    <label>

                        Password

                    </label>

                    <input

                        type="password"

                        name="password"

                        value={formData.password}

                        onChange={handleChange}

                        placeholder="Password"

                        required={!admin}

                    />

                    <label>

                        Confirm Password

                    </label>

                    <input

                        type="password"

                        name="confirmPassword"

                        value={formData.confirmPassword}

                        onChange={handleChange}

                        placeholder="Confirm Password"

                        required={!admin}

                    />

                    <div className="modal-buttons">

                        <button

                            type="button"

                            className="cancel-btn"

                            onClick={onClose}

                        >

                            Cancel

                        </button>

                        <button

                            type="submit"

                            className="save-btn"

                        >

                            {

                                admin

                                ?

                                "Update"

                                :

                                "Save"

                            }

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}

export default AdminModal;