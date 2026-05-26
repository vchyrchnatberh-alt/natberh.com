import React from "react";
import s from "./style.module.scss";
import Image from "next/image";

interface AnimatedLogoProps {
  shadow: boolean;
}

const AnimatedLogo: React.FC<AnimatedLogoProps> = ({ shadow }) => {
  return (
    <div className={s.container}>
      <div className={s.logo}>
        <Image
          src="/Logo.svg"
          width={400}
          height={400}
          alt=""
          className={s.logoIcon}
          priority={true}
        />
        {shadow && <div className={s.shadow} />}
      </div>
    </div>
  );
};

export default AnimatedLogo;
