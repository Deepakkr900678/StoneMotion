import React, { useState, useEffect, useRef } from "react";

const HeroSection = () => {
    const [isVisible, setIsVisible] = useState(false);
    const videoRef = useRef(null);

    useEffect(() => {
        setIsVisible(true);
        if (videoRef.current) {
            videoRef.current.play();
        }
    }, []);

    return (
        <div className="min-h-screen bg-white relative overflow-hidden">
            <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="absolute bottom-0 right-0 w-[55%] h-[80vh] object-cover"
            >
                <source src="/videos/stone.mp4" type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-white/70 -z-10"></div>
            <div className="bg-[#f2ede6] text-center py-2 px-4 relative z-10">
                <span className="text-sm">
                    Get 20% off <span className="italic font-medium">Pro Subscription</span> →
                </span>
            </div>

            <header className="pt-8 pb-8 text-center">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
                    At
                    <span className="inline-block w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 bg-gray-900 rounded-full mx-2 mb-1"></span>
                    ms.
                </h1>
                <p className="text-lg md:text-xl text-gray-600 max-w-md mx-auto">
                    The official Atomic Habits app
                </p>
            </header>

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between max-w-6xl mx-auto px-6 py-16 min-h-[80vh]">
                <div
                    className={`flex-1 max-w-lg transition-all duration-1000 transform ${
                        isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"
                    }`}
                >
                    <h1 className="text-5xl md:text-6xl font-light text-gray-900 mb-6 leading-tight">
                        <span className="italic">Tiny changes,</span>
                        <br />
                        <span className="font-medium">remarkable results.</span>
                    </h1>
                    <p className="text-gray-600 text-lg mb-8 leading-relaxed max-w-md">
                        Based on the easy yet proven habit change system from the NYT
                        best-seller by James Clear, Atoms is a habit app like no other.
                    </p>

                    <div className="flex gap-4">
                        <img
                            src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                            alt="App Store"
                            className="h-12"
                        />
                        <img
                            src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                            alt="Google Play"
                            className="h-12"
                        />
                    </div>
                </div>

                <div
                    className={`flex-1 flex justify-center mt-12 lg:mt-0 transition-all duration-1200 delay-300 transform ${
                        isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                    }`}
                >
                    <div className="relative">
                        <div className="w-72 h-[560px] bg-transparent border-black border-8 rounded-[3rem] p-2 shadow-2xl">
                            <div className="w-full h-full bg-transparent rounded-[2.5rem] overflow-hidden relative flex flex-col">
                                <div className="flex justify-between items-center px-6 py-4">
                                    <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                                    <h2 className="font-medium text-gray-700">Habits</h2>
                                </div>
                                <div className="flex flex-1 flex-col items-center justify-center px-8 pb-20 text-center">
                                    <h3 className="text-2xl font-light text-gray-900 mb-4 leading-tight">
                                        Create your <br /> first habit
                                    </h3>
                                    <p className="text-gray-500 text-sm mb-8">
                                        This is where you will track your habits.
                                    </p>
                                    <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-medium px-6 py-3 rounded-full flex items-center gap-2 mx-auto transition-all duration-300 transform hover:scale-105">
                                        Create a habit <span className="text-lg">+</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;


