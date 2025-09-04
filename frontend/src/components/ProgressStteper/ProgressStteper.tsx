import React, { type JSX } from "react";
import "./ProgressStteper.css";
import DriveFolderUploadIcon from "@mui/icons-material/DriveFolderUpload";
import PsychologyIcon from "@mui/icons-material/Psychology";
import InsightsIcon from "@mui/icons-material/Insights";

interface ProgressStepperProps {
  currentStep: number;
  stepsArray: string[];
}

const stepIcon: Record<string, JSX.Element> = {
  "Choose Dataset": <DriveFolderUploadIcon />,
  "Select Algorithm": <PsychologyIcon />,
  "View Results": <InsightsIcon />,
};

const ProgressStepper: React.FC<ProgressStepperProps> = ({
  currentStep,
  stepsArray,
}) => {
    const fillHeight = ((currentStep / stepsArray.length) * 100);
    console.log(fillHeight);
  return (
    <div className="progress-wrapper">
      {/* Continuous bar */}
      <div className="progress-bar-bg">
        <div
          className="progress-bar-fill"
          style={{
              height: `${fillHeight}%`,
          }}
         
        ></div>
      </div>

      {/* Steps */}
      <div className="progress-step"
      >
        {stepsArray.map((step, index) => {
          const isCurrent = index === currentStep;
          const isCompleted = index < currentStep;

          return (
            <div
              className={`progress-step ${
                isCurrent ? "current" : isCompleted ? "completed" : "notCurrent"
              }`}
              key={index}
            >
              <div className="iconNlabel">
                {stepIcon[step]}
               
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressStepper;
