"use client";

import { SlideCover } from "@/components/slides/SlideCover";
import { SlidePurpose } from "@/components/slides/SlidePurpose";
import { SlideRole } from "@/components/slides/SlideRole";
import { SlideTraffic } from "@/components/slides/SlideTraffic";
import { SlideHostingOptions } from "@/components/slides/SlideHostingOptions";
import { SlideHostinger } from "@/components/slides/SlideHostinger"; // Traditional
import { SlideVercel } from "@/components/slides/SlideVercel"; // Cloud
import { SlideArchitecture } from "@/components/slides/SlideArchitecture"; // Flow
import { SlideCostComparison } from "@/components/slides/SlideCostComparison";
import { SlideAdminScope } from "@/components/slides/SlideAdminScope";
import { SlideScope } from "@/components/slides/SlideScope"; // Evolution
import { SlidePageValue } from "@/components/slides/SlidePageValue";
import { SlideInvestment } from "@/components/slides/SlideInvestment";
import { SlideRealignment } from "@/components/slides/SlideRealignment";
import { SlideHospitalValue } from "@/components/slides/SlideHospitalValue";
import { SlideRecommendation } from "@/components/slides/SlideRecommendation";
import { SlideDelivery } from "@/components/slides/SlideDelivery";

import { SlideBackendData } from "@/components/slides/SlideBackendData";
import { SlideTechStack } from "@/components/slides/SlideTechStack";
import { SlideServerless } from "@/components/slides/SlideServerless";
import { SlideSecurity } from "@/components/slides/SlideSecurity";
import { SlidePaidTriggers } from "@/components/slides/SlidePaidTriggers";
import { SlideIndicativeCost } from "@/components/slides/SlideIndicativeCost";
import { SlideUpgradeFlow } from "@/components/slides/SlideUpgradeFlow";
import { SlideTrafficCost } from "@/components/slides/SlideTrafficCost";

export default function PresentationPage() {
    return (
        <main className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth">
            <SlideCover />
            <SlidePurpose />
            <SlideRole />
            <SlideTraffic />
            <SlideHostingOptions />
            <SlideHostinger />
            <SlideVercel />
            <SlideBackendData />
            <SlideTechStack />
            <SlideServerless />
            <SlideSecurity />
            <SlideArchitecture />
            <SlideCostComparison />
            <SlidePaidTriggers />
            <SlideIndicativeCost />
            <SlideUpgradeFlow />
            <SlideTrafficCost />
            <SlideAdminScope />
            <SlideScope />
            <SlidePageValue />
            <SlideInvestment />
            <SlideRealignment />
            <SlideHospitalValue />
            <SlideRecommendation />
            <SlideDelivery />
        </main>
    );
}
