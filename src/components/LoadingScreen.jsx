import { useProgress } from "@react-three/drei";
import { useEffect } from "react";

export const LoadingScreen = ({ started, setStarted }) => {
    const { progress } = useProgress();

    useEffect(() => {
        if (progress === 100) {
            setTimeout(() => {
                setStarted(true);
            }, 500);
        }
    }, [progress]);

    return (
        <div
            className={`loadingScreen ${started ? "loadingScreen--started" : ""}`}
        >
            <div className="loadingScreen__progress">
                <div
                    className="loadingScreen__progress__value"
                    style={{
                        width: `${progress}%`,
                    }}
                />
            </div>
            <div className="loadingScreen__board">
                <h1 className="loadingScreen__title">Initializing...</h1>
                <div className="loadingScreen__percentage">{Math.round(progress)}%</div>
            </div>
        </div>
    );
};
