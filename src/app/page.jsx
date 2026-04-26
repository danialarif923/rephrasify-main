"use client";
import LayoutWrapper from "@/components/component/layout-wrapper";
import { useState, useEffect } from "react";
import { LandingPage } from "@/components/component/landing-page";
import { FAQLanding } from "@/components/component/faq-landing";
import LoggedInLanding from "./testing/logged-landing";
import { LandingPageComponent } from "@/components/landing-page";
import Loading from "@/components/component/loading";

export default function MainPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    // Check if the token exists (or if it has expired using custom logic)
    const token = localStorage.getItem("token");

    if (token) {
      setIsLoggedIn(true); // User is logged in
    } else {
      setIsLoggedIn(false); // User is not logged in
    }
    setLoading(false);
  }, []);

  if (loading) {
    return <Loading />;
  }
  return (
    <>
      {/* Conditional rendering based on the token */}
      {isLoggedIn ? (
        <LayoutWrapper>
          <LoggedInLanding />
        </LayoutWrapper>
      ) : (
        <LayoutWrapper showHeader={false} showNavBar={false}>
          <LandingPageComponent />
        </LayoutWrapper>
      )}
    </>
  );
}
