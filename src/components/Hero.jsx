// const Hero = () => {
//   return (
//     <section id="home" className="hero">
//       <video 
//         autoPlay 
//         loop 
//         muted 
//         playsInline 
//         className="hero-video"
//       >
//         <source src="/tk-video.mp4" type="video/mp4" />
//         Your browser does not support the video tag.
//       </video>
//       <div className="hero-overlay"></div>
      
//       <div className="hero-content">
//         <span className="hero-subtitle">Stories of Love & Joy</span>
//         <h1 className="heading-lg hero-title">TK Moments</h1>
//         <p style={{ marginBottom: '2rem', fontSize: '1.2rem', fontWeight: 300 }}>
//           Best Wedding Photographers in Mumbai, India
//         </p>
//         <a href="#contact" className="btn btn-outline btn-light">Get in Touch</a>
//       </div>
//     </section>
//   );
// };

// export default Hero;

const Hero = () => {
  return (
    <section id="home" className="relative min-h-[100svh] w-full overflow-hidden">
      
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute w-full h-full object-cover"
      >
        <source src="/tk-video.mp4" type="video/mp4" />
      </video>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-4 pt-20 text-center text-white">
        
        <h1 className="mb-4 max-w-full text-4xl font-light tracking-wide sm:text-5xl md:text-7xl">
          TK Moments
        </h1>

        <p className="mb-6 max-w-[22rem] text-base font-light sm:text-lg md:max-w-none md:text-xl">
          Stories of Love & Joy of Weddings
        </p>

        <a
          href="#contact"
          className="border border-white px-6 py-3 text-sm tracking-wide hover:bg-white hover:text-black transition"
        >
          Get in Touch
        </a>
      </div>
    </section>
  );
};

export default Hero;
