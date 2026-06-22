import React from 'react';
import { SplineScene } from "@/components/ui/spline";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";

const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <Card className="w-full h-[600px] bg-black/[0.96] relative overflow-hidden mb-8">
          <Spotlight
            className="-top-40 left-0 md:left-60 md:-top-20"
            fill="white"
          />
          
          <div className="flex h-full">
            {/* Left content */}
            <div className="flex-1 p-8 relative z-10 flex flex-col justify-center">
              <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
                Transform Your Body,<br />Transform Your <span>Life</span>
              </h1>
              <p className="mt-4 text-neutral-300 max-w-lg">
                Join AB Fitness First and experience world-class training, state-of-the-art equipment, and expert guidance to help you achieve your fitness goals.
              </p>
              <div className="hero-btns mt-6">
                <a href="#membership" className="btn btn-yellow">Join Now</a>
                <a href="#classes" className="btn btn-outline">View Classes</a>
              </div>
            </div>

            {/* Right content */}
            <div className="flex-1 relative">
              <SplineScene 
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
            </div>
          </div>
        </Card>

        <div className="hero-stats">
          <div className="stat-item">
            <h3>15+</h3>
            <p>Years Experience</p>
          </div>
          <div className="stat-item">
            <h3>50+</h3>
            <p>Expert Trainers</p>
          </div>
          <div className="stat-item">
            <h3>100+</h3>
            <p>Fitness Classes</p>
          </div>
          <div className="stat-item">
            <h3>10K+</h3>
            <p>Happy Members</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
