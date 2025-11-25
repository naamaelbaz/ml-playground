import React, { type JSX } from "react"
import { useState,useRef } from "react";
import ProgressStteper from "../../components/ProgressStteper/ProgressStteper";
import "./MidStagePage.css";
import DriveFolderUploadIcon from "@mui/icons-material/DriveFolderUpload";
import ParkIcon from '@mui/icons-material/Park';
import HubIcon from '@mui/icons-material/Hub';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';

const MidStagePage: React.FC = () =>{

    interface Algo2Choose{
        id:number; 
        name: string; 
        type: string; 
        icon: JSX.Element;
    }
    
    const [currentStep,setCurrentStep] = useState<number>(0); 
    const steps = ["Choose Dataset", "Select Algorithm", "View Results"]; 
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const [dragActive, setDragActive] = useState<boolean>(false); 
    const [selectedFiles,setFilesArr] = useState<Array<File>>([]); 
    const algorithms: Array<Algo2Choose> = 
        [{id: 0,name: "Desicion Tree", type: "Classification", icon:<ParkIcon/>},
        {id: 1, name: "ANN", type: "Nueral Net", icon: <HubIcon/>} ,
        {id: 2,name: "DIANA", type: "Clustering", icon: <HubIcon/>},
        {id: 3,name: "AGNES", type: "Clustering", icon: <HubIcon/>},  
        {id: 4,name: "OPTIC", type: "Clustering", icon: <HubIcon/>} ]

    const handelDragEnter=(e: React.DragEvent<HTMLDivElement>)=>{
        e.preventDefault(); 
        e.stopPropagation(); 
        setDragActive(true); 
    }

    const handelDragOver=(e: React.DragEvent<HTMLDivElement>)=>{
        e.preventDefault();
        e.stopPropagation(); 
        if(e.dataTransfer) e.dataTransfer.dropEffect = "copy"; 
        setDragActive(true);
    }

    const handelDragLeave=(e: React.DragEvent<HTMLDivElement>)=>{
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false); 
    }

    const handelDrop=(e: React.DragEvent<HTMLDivElement>)=>{
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);

        const dt = e.dataTransfer;
        if(dt.files && dt.files.length>0 && dt){
            setFilesArr(Array.from(dt.files)); 
            console.log("selected file drop:",Array.from(dt.files)[0]);
            dt.clearData; 
        } 
    }

const renderAlgoMode =()=>{
   
    return(
        
        <>
          <div className="algo-container">
            
               
                    <div className="dataset-content">
                        
                        <div className="header-content">
                            UPLOADED DATASET
                        </div>
                        <div className="file-content">
                            <div className="file-nameNicon">
                                <InsertDriveFileIcon/>
                                <div className="file-name">{selectedFiles[0].name}</div>
                            <div className="file-size">
                                {humanFileSize(selectedFiles[0].size)}
                            </div>
                            </div>
                           
                     
                         <div className="can-button">
                            <DeleteSweepIcon/>
                         </div>
                        </div>
                       
                    </div>

                    <div className="choose-section">
                        <div className="items">
                            {algorithms.map((item,index)=>{
                                return (
                                <div className="item-card" key={index}>
                                    <div>
                                        <div className="nameNicon">
                                        {item.icon}
                                        <div className="algo-name">{item.name}</div>
                                        <div className="algo-icon"></div>
                                        </div>
                                    </div>  
                                    <div className="algo-type">{item.type}</div>
                                </div>
                            );
                            })}
                        </div>
                    </div>
                </div>
         
        
        </>
    )
}

const renderResultsMode = ()=>{
    return(
        <>
            <p>View Insigts</p>
        </>
    )
}

const handleBack =() =>{
    setCurrentStep((prev)=>Math.max(0,prev-1)); 
}

const handleNext =()=>{
    setCurrentStep((prev)=>Math.min(steps.length-1,prev+1))
}

const handleBrows =()=>{
    if(fileInputRef.current){
        fileInputRef.current.click();
    }
}

const handleChangeFile=(e: React.ChangeEvent<HTMLInputElement>)=>{
    if(e?.target.files && e.target.files.length>0){
        console.log("selected file:", e.target.files);
         setFilesArr(Array.from(e.target.files))
    }
}

const humanFileSize = (size: number) => {
if (size === 0) return "0 B";
const i = Math.floor(Math.log(size) / Math.log(1024));
const sizes = ["B", "KB", "MB", "GB", "TB"];
return (size / Math.pow(1024, i)).toFixed(1) + " " + sizes[i];
};

const renderStage = () =>{
  
    if(currentStep === 1){
        return renderAlgoMode(); 
    }
    else if(currentStep === 2){
        return renderResultsMode(); 
    }
    else{return (
        <>      
                 <div className="uploaData-container">
                        <div className="uploaData-main">
                            <div className="uploadData-title">
                                    UPLOAD YOUR DATASET
                            </div>
                            <div className={`uploaData-drop-container ${dragActive ? 'active' : ''}`}
                                onDragOver={handelDragOver}
                                onDragLeave={handelDragLeave}
                                onDrop={handelDrop}
                                role="button"
                                tabIndex={0}
                            >
                             
                                {/* <div className="uploaData-drop-main"> */}
                                    <div className="uploaData-drop-icon">
                                       <div className={`icon-inner ${dragActive ? "bounce" : ""}`}>
                                        <DriveFolderUploadIcon fontSize="large" />
                                       </div>
                                    </div>
                                    <div className="uploaData-drop-items">
                                    <div className="uploaData-drop-guid">
                                        Drag and drop file here, or: 
                                    </div>
                                    <div className="uploaData-drop-button">
                                        <input
                                            type="file"
                                            ref={fileInputRef}
                                            onChange={handleChangeFile}
                                            style={{display:"none"}}
                                        />
                                        <button onClick={handleBrows}>Brows Files</button>
                                    </div>
                                    </div>
                                {/* </div> */}

                             {selectedFiles.length > 0 && (
                            <div className="selected-files">
                            <strong>Selected:</strong>
                            <ul>
                            {selectedFiles.map((f, idx) => (
                            <li key={idx}>
                            {f.name} • {humanFileSize(f.size)}
                            </li>
                            ))}
                            </ul>
                            </div>
                            )}
                            </div>
                        </div>
                 </div>
                
        </>

    )}

}
    
    return (
            <>
            <div className="main-container">
                
                <ProgressStteper currentStep={currentStep+1} stepsArray={steps}/>
                
                {renderStage()}
               
             
               
             
              </div>
                <div className="btn-midS">
                <button className="button-midS" onClick={()=>{handleBack()}}>Back</button>
                <button className="button-midS" onClick={()=>{handleNext()}}>Next</button>
                </div>
          
            </>)
}; 

export default MidStagePage; 
