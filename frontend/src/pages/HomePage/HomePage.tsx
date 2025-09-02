import React from "react";
import "./HomePage.css"; 
import homepage from '../../assets/homepage.png'
import { useNavigate } from "react-router-dom";

const HomePage: React.FC = () => {
    const navigate = useNavigate(); 
    const handleGetSarted =()=>{
        navigate("/options")
    }
    return(
            <div className="container">
                <div className="main">
                    <div className="text"> 
                        <div className="fir-text">ML</div>
                        <div className="sec-text">PLAYGROUND</div>
                    </div>
                    <div className="btn-started">
                        <button onClick={handleGetSarted} className="btn">Get Start</button>
                    </div>
                </div>
                <div className="image-section">
                    <img
                        src={homepage}
                        alt="machine learning tools"
                        style={{width:"400px", height:"550px"}}
                    ></img>
                </div>
            </div>
     );
}
export default HomePage; 