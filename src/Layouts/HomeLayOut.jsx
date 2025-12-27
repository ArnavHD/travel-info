import React, { Suspense } from "react";
import NavBar from "../Components/NavBar";
import ContentBox from "../Components/ContentBox/ContentBox";

const HomeLayOut = () => {
  return (
    <div className="min-h-screen h-32 bg-[url('/images/Rectangle_1.png')] bg-no-repeat bg-cover bg-[#C4C4C4]">
      <div className="absolute inset-0 bg-[rgba(0,0,0,0.7)]/70">
        <header>
          <NavBar></NavBar>
        </header>
        <main>
          <Suspense
            fallback={
              <span className="loading loading-spinner text-error"></span>
            }
          >
            <ContentBox></ContentBox>
          </Suspense>
        </main>
      </div>
    </div>
  );
};

export default HomeLayOut;
