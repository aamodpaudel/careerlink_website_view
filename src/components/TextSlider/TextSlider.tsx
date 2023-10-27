import React, { useEffect, useState } from "react";

interface textSliderProps {
  texts: string[];
}

const TextSlider: React.FC<textSliderProps> = (props) => {
  const { texts } = props;
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % texts.length);
    }, 2000);

    return () => clearInterval(interval);
  });
  return <span>{texts[currentIndex]}</span>;
};

export { TextSlider };
