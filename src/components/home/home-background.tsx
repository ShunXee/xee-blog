"use client";
import ColorBends from "@/components/home/color-bends";

export function HomeBackground() {

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 overflow-hidden h-130 sm:h-155 lg:h-190 xl:h-215">
      <ColorBends
        colors={["#ff5c7a", "#8a5cff", "#00ffd1"]}
        rotation={-90}
        speed={0.51}
        scale={1}
        frequency={1}
        warpStrength={1}
        mouseInfluence={0.9}
        parallax={1.05}
        noise={0.1}
        transparent
        autoRotate={1}
      />

      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(9,9,11,1)_0%,rgba(9,9,11,0.92)_20%,rgba(9,9,11,0.75)_42%,rgba(9,9,11,0.38)_68%,rgba(9,9,11,0.08)_100%)] lg:hidden" />

      <div className="absolute inset-0 hidden lg:block bg-[linear-gradient(to_right,rgba(9,9,11,0.9)_0%,rgba(9,9,11,0.78)_24%,rgba(9,9,11,0.3)_44%,rgba(9,9,11,0)_64%)]" />

      <div className="absolute inset-0 hidden lg:block bg-[linear-gradient(to_top,rgba(9,9,11,1)_0%,rgba(9,9,11,0.9)_18%,rgba(9,9,11,0.3)_36%,rgba(9,9,11,0.12)_58%,rgba(9,9,11,0)_100%)]" />
    </div>
  );
}