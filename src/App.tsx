import { useEffect, useState } from "react";
import {
  distronixLogo,
  facebook,
  group,
  linkdin,
  mobile_group,
  mobile_vector,
  skeleton,
  twitter,
} from "./assets/assets";
import { commingSoon } from "./data/comming-soon";
import "./index.css";

export function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = windowSize.width < 768;
  const isTablet = windowSize.width >= 768 && windowSize.width <= 1024;

  return (
    <div className="w-screen h-screen overflow-hidden relative">
      <img
        src={mobile_vector}
        alt="mobile_vector"
        loading="lazy"
        className="absolute top-0 left-0 object-cover lg:hidden"
      />
      <div
        className={`absolute  right-0 w-full h-full ${isMobile ? "top-[38%]" : isTablet ? "top-[25%]" : "top-0"}`}
      >
        <div className="relative w-full h-full">
          {!isLoaded && (
            <img
              src={skeleton}
              alt="group"
              loading="lazy"
              className={`absolute top-0 right-0 object-cover blur-sm animate-pulse ${isMobile ? "flex w-[85vw] h-auto" : isTablet ? "flex w-[85vw] h-auto" : "flex h-[86vh] xl:h-[93vh]"}`}
            />
          )}
          <img
            src={group}
            alt="group"
            loading="lazy"
            onLoad={() => setIsLoaded(true)}
            className={`absolute top-0 right-0 h-[40vh] ${isMobile ? "hidden" : isTablet ? "hidden" : "flex h-[86vh] xl:h-[93vh]"} object-cover transition-opacity duration-700 ${isLoaded ? "opacity-100" : "opacity-0"}`}
          />
          <img
            src={mobile_group}
            alt="group"
            loading="lazy"
            onLoad={() => setIsLoaded(true)}
            className={`absolute top-0 right-0 w-[85vw] h-auto object-cover ${isMobile || isTablet ? "flex" : "hidden"}`}
          />
        </div>
      </div>
      <img
        src={distronixLogo}
        alt="distronix_logo"
        className="p-5 sm:p-8 w-52 sm:w-65 object-contain"
        width={260}
        height={100}
      />
      <div
        className={`text-white flex items-center ${isMobile || isTablet ? "pl-0" : "pl-[10.5vw]"} pt-[5vh]`}
      >
        <div
          className={`${isMobile || isTablet ? "w-full" : "max-w-[70vw] xl:max-w-[50vw]"}`}
        >
          <h1
            className={`font-['Oswald'] font-bold leading-[1.1] 
                   text-3xl text-center  ${isMobile ? "text-4xl" : isTablet ? "text-5xl" : "text-[clamp(2.5rem,4vw,5rem)] text-left whitespace-pre-line"}`}
          >
            {commingSoon.title}
          </h1>

          {/* Description */}
          <p
            className={`mt-[3vh] text-sm lg:text-[clamp(0.9rem,1.2vw,1.1rem)] 
                  font-light tracking-wide whitespace-pre-line ${isMobile || isTablet ? "text-center" : "text-left"}`}
          >
            {commingSoon.description}
          </p>

          {/* Social Section */}
          <div
            className={`${isMobile || isTablet ? "text-center absolute bottom-[5vh]" : "text-left relative bottom-0"}  w-full left-0`}
          >
            <div
              className={`flex flex-wrap items-end ${isMobile || isTablet ? "justify-center" : "justify-start mt-[7vh]"} gap-[2vw]`}
            >
              <div className="text-[clamp(0.7rem,1vw,0.7rem)] tracking-[0.25rem] font-light">
                {commingSoon.social}
              </div>

              <div className="flex items-center gap-[1vw]">
                <a
                  target="_blank"
                  href="https://www.linkedin.com/company/distronix/"
                >
                  <img
                    src={linkdin}
                    alt="linkedin"
                    className="w-[1.5vw] min-w-4.5"
                  />
                </a>
                <a
                  target="_blank"
                  href="https://www.facebook.com/share/1B3L5sRk1L/"
                >
                  <img
                    src={facebook}
                    alt="facebook"
                    className="w-[1.5vw] min-w-4.5"
                  />
                </a>

                <a target="_blank" href="https://x.com/DistronixLabs?s=20">
                  <img
                    src={twitter}
                    alt="twitter"
                    className="w-[1.3vw] min-w-4"
                  />
                </a>
              </div>
            </div>

            {/* Footer */}
            <div
              className={`${isMobile || isTablet ? "mt-2" : "mt-[14vh]"} text-[clamp(0.8rem,1vw,1rem)] text-[#54C1BF]`}
            >
              Connect: &nbsp; Email: info@distronix.com
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
