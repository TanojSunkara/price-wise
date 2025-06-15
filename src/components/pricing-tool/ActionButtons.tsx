
import React from 'react';
import { Button } from "@/components/ui/button";
import { Loader2, RotateCcw } from 'lucide-react';

interface ActionButtonsProps {
    showResults: boolean;
    isLoading: boolean;
    onCalculateClick: () => void;
    onResetClick: () => void;
}

const ActionButtons: React.FC<ActionButtonsProps> = ({
    showResults,
    isLoading,
    onCalculateClick,
    onResetClick
}) => {
    return (
        <>
            {showResults ? (
                <Button onClick={onResetClick} variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 transition-colors font-semibold px-8 py-4 rounded-lg text-lg w-full">
                    <RotateCcw className="mr-2 h-5 w-5" />
                    Reset
                </Button>
            ) : (
                <Button onClick={onCalculateClick} disabled={isLoading} className="bg-white text-background hover:bg-white/90 hover:scale-105 transition-transform duration-300 font-semibold px-8 py-4 rounded-lg text-lg w-full">
                    {isLoading ? <Loader2 className="animate-spin" /> : "Calculate"}
                </Button>
            )}
        </>
    );
};

export default ActionButtons;
