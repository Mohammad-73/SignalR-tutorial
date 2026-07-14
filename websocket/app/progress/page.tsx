"use client";

import { startProgress } from "@/core/signalRService";
import { useAppContext } from "@/provider/app.provider";
import { Button, Label, ProgressBar } from "@heroui/react";

export default function ProgressPage(){
    const appContext = useAppContext();
    
    return (
        <>
         <ProgressBar value={appContext.progress}>
      <Label>Loading...</Label>
      <ProgressBar.Output />
      <ProgressBar.Track>
        <ProgressBar.Fill />
      </ProgressBar.Track>
    </ProgressBar>
    <Button className="mt-5" onPress={() => startProgress()}>Click me</Button>
        </>
    )
}