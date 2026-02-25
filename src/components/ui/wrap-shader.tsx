"use client";

import { Warp } from "@paper-design/shaders-react";
import { cn } from "@/lib/utils";

interface WarpShaderHeroProps {
    children?: React.ReactNode;
    className?: string;
    colors?: string[];
}

export default function WarpShaderHero({
    children,
    className,
    colors = ["#11117E", "#C67905", "#1A1A5E", "#E6A905"]
}: WarpShaderHeroProps) {
    return (
        <div className={cn("relative overflow-hidden", className)}>
            <div className="absolute inset-0 z-0">
                <Warp
                    style={{ height: "100%", width: "100%" }}
                    proportion={0.45}
                    softness={1}
                    distortion={0.25}
                    swirl={0.8}
                    swirlIterations={10}
                    shape="checks"
                    shapeScale={0.1}
                    scale={1}
                    rotation={0}
                    speed={0.5}
                    colors={colors}
                />
                <div className="absolute inset-0 bg-black/20" /> {/* Subtle overlay for better text contrast */}
            </div>

            <div className="relative z-10 w-full">
                {children}
            </div>
        </div>
    );
}
