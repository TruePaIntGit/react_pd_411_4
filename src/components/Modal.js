import './Modal.css';
import { useState } from 'react';

function Modal(){
    let [open,setOpen] = useState(false);
    let image = "https://upload.wikimedia.org/wikipedia/ru/thumb/1/19/Serial-experiments-lain-ost.jpg/500px-Serial-experiments-lain-ost.jpg";
    return(
        <div>
            <img src={image}
            className='small' 
            onClick={() => setOpen(true)}
            style={{display:open ? "none":"block"}}/>
            {
                open && (
                    <div>
                        <div>
                            <img src={image} className='big' onClick={() => setOpen(false)}/>
                        </div>
                    </div>
                )
            }
        </div>
    )
}

export default Modal;