import Link from "next/link";
import { useState } from "react";
import Modal from "../Modal";

export default function Header(){
const [modal, setModal] = useState(false)

function openModal(){
    setModal(true)
}

    return(
        <header>
             <div className="header_logo">
                <img src="./img/Travel.png" alt="header_logo" />
              </div>

               
            <div className="header_rigth">
                <div onClick={openModal} className="menu">
                <img src="./img/menu.png" alt="" />
               </div>
               
               <Modal open={modal}>
                 <div className="modal_centr">
                    <div onClick={() => setModal(false)} className="close">
                        <img src="./img/close.png" alt="close" />
                    </div>
                 </div>
               </Modal>
               <ul className="list_header">
                   <li>
                    <Link href="#" className="lnk">Home</Link>
                   </li>
                   <li>
                    <Link href="#" className="lnk">About</Link>
                   </li>
                   <li>
                    <Link href="#" className="lnk">Discover</Link>
                   </li>
                   <li>
                    <Link href="#" className="lnk">Place</Link>
                   </li>
               </ul>
            </div>
        </header>
    )
}