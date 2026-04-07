import { EtheralShadow } from "./etheral-shadow";

const DemoOne = () => {
  return (
    <div className="flex w-full h-screen justify-center items-center bg-background">
      <EtheralShadow
        color="rgba(113, 127, 107, 0.4)" // Soft Sage
        animation={{ scale: 100, speed: 90 }}
        noise={{ opacity: 1, scale: 1.2 }}
        sizing="fill"
      >
        <div className="flex items-center justify-center h-full">
            <h1 className="md:text-7xl text-6xl lg:text-8xl font-bold text-center text-primary relative z-20 font-headline italic">
                Etheral Shadows
            </h1>
        </div>
      </EtheralShadow>
    </div>
  );
};

export { DemoOne };
