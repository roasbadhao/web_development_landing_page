import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import './Homeportfolio.css'
gsap.registerPlugin(ScrollTrigger);

const Homeportfolio = ({ images = [], texts = [], googleIcon, appleIcon }) => {

  const imageRefs = useRef([]);
  const textRefs = useRef([]);
  const progressBarRef = useRef(null);

  useEffect(() => {

    const setActive = (index) => {

      imageRefs.current.forEach((img, i) => {
        if (img) img.classList.toggle("active", i === index);
      });

      textRefs.current.forEach((txt, i) => {
        if (txt) txt.classList.toggle("active", i === index);
      });

      let progress = 0;

      if (index >= 2) {
        progress = (index / (images.length - 1)) * 100;
      }

      gsap.to(progressBarRef.current, {
        width: `${progress}%`,
        duration: 0.3,
        ease: "power1.out",
      });
    };

    images.forEach((_, index) => {
      ScrollTrigger.create({
        trigger: ".scroll-section",
        start: () => "top -" + window.innerHeight * index,
        end: () => "+=" + window.innerHeight,
        onEnter: () => setActive(index),
        onEnterBack: () => setActive(index),
      });
    });

  }, [images]);

  return (
    <section className="scroll-section">

      <div className="wrapper">

        <div className="left">

          {images.map((src, i) => (
            <div
              key={i}
              className={`image ${i === 0 ? "active" : ""}`}
              ref={(el) => (imageRefs.current[i] = el)}
            >
              <img src={src} alt={`scroll-${i}`} />
            </div>
          ))}

        </div>

        <div className="right">

          <div className="progress-bar-container">
            <div className="progress-bar" ref={progressBarRef}></div>
          </div>

          {texts.map((item, i) => (
            <div
              key={i}
              className={`text ${i === 0 ? "active" : ""}`}
              ref={(el) => (textRefs.current[i] = el)}
            >
              <h2>{item.heading}</h2>
              <p>{item.paragraph}</p>

              <ul className="appsd">

                {item.playStore && (
                  <li>
                    <a href={item.playStore} target="_blank" rel="noreferrer">
                      {googleIcon && <img src={googleIcon} alt="playstore" />}
                    </a>
                  </li>
                )}

                {item.appStore && (
                  <li>
                    <a href={item.appStore} target="_blank" rel="noreferrer">
                      {appleIcon && <img src={appleIcon} alt="appstore" />}
                    </a>
                  </li>
                )}

              </ul>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Homeportfolio;