"use client";

import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";

export default function ScrollHero() {
    return (
        <ScrollyCanvas>
            {({ scrollYProgress }) => <Overlay scrollYProgress={scrollYProgress} />}
        </ScrollyCanvas>
    );
}
