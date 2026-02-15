import { createFileRoute } from "@tanstack/react-router";
import { ResizableSlider } from "../components/ResizableSlider";
import { Navigation } from "../components/Navbar";

export const Route = createFileRoute("/slider")({ component: SliderPage });

function SliderPage() {
    return (
        <div className="min-h-screen">
            <Navigation />
            <div className="pt-20">
                <div className="max-w-7xl mx-auto px-6 py-8">
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-gray-900 mb-3">
                            Resizable Slider
                        </h1>
                        <p className="text-lg text-gray-600">
                            Drag the handle to resize the panels. A smooth, interactive
                            resizable slider component with pointer capture for a seamless
                            drag experience.
                        </p>
                    </div>
                </div>
                <ResizableSlider />
            </div>
        </div>
    );
}
