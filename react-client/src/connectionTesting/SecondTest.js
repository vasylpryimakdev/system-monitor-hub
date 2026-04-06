import { useEffect } from 'react';
import socket from '../socketConnection';

const SecondTest = ()=> {

    useEffect(()=>{
        socket.emit('secondTest',"DataDataData");
    })

    const emitWelcome = ()=>{
        socket.emit('welcomeButton',"Welcome Button was pressed")
    }

    const emitEvent = ()=>{
        socket.connect('http://localhost:3000',emitWelcome,{token:'23jrtiheriufyqwidsf'})
    }


    return <button onClick={emitEvent}>Emit something</button>
}

export default SecondTest