import React from "react"
import { useState } from "react";
import ProgressStteper from "../../components/ProgressStteper/ProgressStteper";

const MidStagePage: React.FC = () =>{
    const [currentStep,setCurrentStep] = useState<number>(0); 
    const steps = ["Choose Dataset", "Select Algorithm", "View Results"]; 

    const renderCurrentStep=(step:number)=>{
        if(step === 0){
            return (
            <>
            <h1>This is a {steps[step]} stage</h1>
            <p>Select Data to Upload:</p>
            </>

            )
        }
        else if(step === 1){
            return (
            <>
            <h1>This is a {steps[step]} stage</h1>
            <p>Select Algorithm:</p>
            </>

            )
        }else {
            return (
            <>
            <h1>This is a {steps[step]} stage</h1>
            <p>Dashboard: </p>
            </>

            )
        }
        
       
    }
    return (
            <>
                <div>
                    <ProgressStteper currentStep={currentStep} stepsArray={steps}/>
                </div>
                <button onClick={()=>{{if (currentStep > 0) setCurrentStep(currentStep - 1)}}}>Back</button>
                <button onClick={()=>{currentStep>=steps.length ?  setCurrentStep(currentStep) : setCurrentStep(currentStep+1)}}>Next</button>
                
            </>)
}; 

export default MidStagePage; 
