import './Form.css';
import { useState } from 'react';

function Form(props){
    let [value, setValue] = useState('');
    let {addTask} = props;
    let sendSubmit = e =>{
        e.preventDefault();
        addTask(value);
        setValue('');
    }
    return(
        <form >
            <div className='input'>
                <input type="text" className='input' value={value} onChange={e => setValue(e.target.value)} />
                <button type="button" onClick={() => setValue('')}>x</button>
            </div>
            <div className='submit'>
                <button onClick={sendSubmit}>Submit</button>

            </div>
        </form>
    )
}
export default Form;