import { FaPencilAlt } from "react-icons/fa";
import { Cloudinary } from "@cloudinary/url-gen";
import { AdvancedImage } from '@cloudinary/react';
import { useEffect, useRef, useState } from "react";
import { apiService } from "../../services/apiService";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
export default function BackgroundUser(){
    const navigate = useNavigate();
    const [cookies,setCookies] = useCookies();
    
    const cloudinaryRef = useRef();
    const widgetRef = useRef();
    const [infoUser,setInfoUser] = useState({
        fullName: "",
        phone: "",
        email: ""
    });
    useEffect(() => {
        cloudinaryRef.current = window.cloudinary;
        widgetRef.current = cloudinaryRef.current.createUploadWidget({
            cloudName: "dcaf9udji",
            uploadPreset: "ml_default"
        },(_,result) => {
            if(result.event === "success"){
                console.log(result.info.secure_url);
            }
        })

    },[])

    useEffect(() => {
        if(!cookies.user){
            navigate("/auth");
        }
        else{
            const user = cookies.user;
            setInfoUser({
                fullName: user.fullName,
                phone: user.phone,
                email: user.email
            })
        }
        
    },[cookies.user,navigate]);
    
    return <>
        {/* <AdvancedImage cldImg={myImage} /> */}
        <div className="card p-4 mb-4">
            <h5>Hồ sơ cá nhân</h5>
            <div className="infoUser">
                <div className="inner-avartar d-flex">
                    <img src="https://images.unsplash.com/photo-1763661582974-ee6218176217?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw3fHx8ZW58MHx8fHx8"/>
                    <FaPencilAlt className="icon-update" onClick={() => widgetRef.current.open()}/>
                </div>
                <form>
                    <label className="mb-2">Họ tên*</label>
                    <input type="text" placeholder="Nhập họ tên" defaultValue={infoUser.fullName}/>
                    
                    <label className="mb-2">Số diện thoại*</label>
                    <input type="text" placeholder="Nhập số điện thoại" defaultValue={infoUser.phone}/>
                    <label className="mb-2">Email*</label>
                    <input type="text" placeholder="Nhập email" defaultValue={infoUser.email}/>
                    <button>Lưu thay đổi</button>
                </form>
            </div>
        </div>
    </>
}