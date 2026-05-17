import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
// import About from './components/AboutSection';
import TKMoments from './components/AboutSection';
import WeddingCarousel from './components/story';
// import  AkshatPhotography from './components/packing';
import Packages from './components/Packages';
// import BookingConfirmation from './components/packing';
import { PackageBuilder } from './components/package-builder'
import Packageposter from './components/packageposter';
// import Footer from './components/fotter';
import MinimalFooter from './components/fotter';




function App() {
  const [showPackageBuilder, setShowPackageBuilder] = useState(false);

  return (
    <>
      {showPackageBuilder ? (
        <PackageBuilder />
      ) : (
        <>
          <Header />
          <Hero />
          <TKMoments />
          <WeddingCarousel/>
          {/* < AkshatPhotography/> */}
          <Packageposter onBuildPackage={() => setShowPackageBuilder(true)} />
          {/* <Footer /> */}
          <MinimalFooter />



        </>
      )}
      
    </>
  );
}

export default App;
