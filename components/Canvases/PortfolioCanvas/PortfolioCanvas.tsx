import React, {
  useEffect,
  useRef,
} from "react";

interface CanvasProps {
  width: number;
  height: number;
  className: string;
  images: string[]
  imagesPos?: number[]
}

interface ImageProps {
  img: HTMLImageElement;
  x: number;
  y: number;
  name: string;
}

const PortfolioCanvas = ({className, width, height, images, imagesPos = [-542, 740] }: CanvasProps) => {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);

  useEffect(() => {
    if (ref.current) {
      ctxRef.current = ref.current.getContext("2d");
      const ctx = ctxRef.current;

      const r = ref.current

      const posX = [0, 570];
      let posY = 0
      let i = 0

      const arr: ImageProps[] = [];

      images.map((el) => {
        const image = new Image();
        image.src = el;
        const tmp = el.slice(3, el.length - 1)
        const a = tmp.split('.')
        arr.push({ img: image, x: posX[i], y: posY, name: a[0]});

        i++;
        if (i < 2) posY += 30;
        else if (i === 3) posY += 400;
        if (i === posX.length) {
          i = 0;
          posY += 400;
        }
      });

      arr.map((el) => {
        const { img, x, y } = el;

        img.onload = function () {
          ctx?.drawImage(img, x, y);
        };
      });

      setInterval(() => {
        if (ctx) ctx.fillStyle = '#f3f7f7'
        ctx?.fillRect(0, 0, 1200, 500)
        arr.map(el => {
          el.y -= 2
          if (el.y === imagesPos[0]) {
            el.y = imagesPos[1]
          }
          ctx?.drawImage(el.img, el.x, el.y)
        })
      }, 35)
    }
  }, []);

  return <canvas className={className} ref={ref} width={width} height={height} />;
};

export default PortfolioCanvas;
