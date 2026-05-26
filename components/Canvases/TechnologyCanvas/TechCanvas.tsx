import React, {
  useEffect,
  useRef,
} from "react";

interface CanvasProps {
  width: number;
  height: number;
}

interface ImageProps {
  img: HTMLImageElement;
  x: number;
  y: number;
  name: string;
}

export const techs: string[] = [
  "/technologies/Laravel.svg",
  "/technologies/Photoshop.svg",
  "/technologies/Figma.svg",
  "/technologies/PHP.svg",
  "/technologies/Stripe.svg",
  "/technologies/PayPal.svg",
  "/technologies/HTML.svg",
  "/technologies/CSS.svg",
  "/technologies/Python.svg",
  "/technologies/VueJS.svg",
  "/technologies/Telegram.svg",
  "/technologies/Arduino.svg",
  "/technologies/Ilustrator.svg",
  "/technologies/Angular.svg",
  "/technologies/Java.svg",
  "/technologies/Wordpress.svg",
  "/technologies/Shopify.svg",
  "/technologies/Firebase.svg",
  "/technologies/Kotlin.svg",
  "/technologies/Node.svg",
  "/technologies/Swift.svg",
  "/technologies/Sass.svg",
  "/technologies/TypeScript.svg",
  "/technologies/React.svg"
];

const TechCanvas = ({ width, height }: CanvasProps) => {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);

  useEffect(() => {
    if (ref.current) {
      ctxRef.current = ref.current.getContext("2d");
      const ctx = ctxRef.current;

      const r = ref.current

      let mousePos: number[] = []
      r.onmousemove = (e) => {
        mousePos = [e.offsetX, e.offsetY]
      }

      const posX = [40, 180, 320, 100, 300];
      let posY = 0
      let i = 0

      const arr: ImageProps[] = [];

      techs.map((el) => {
        const image = new Image();
        image.src = el;
        const tmp = el.slice(14, el.length - 1)
        const a = tmp.split('.')
        arr.push({ img: image, x: posX[i], y: posY, name: a[0] });

        i++;
        if (i < 3) posY += 30;
        else if (i === 3) posY += 150;
        if (i === posX.length) {
          i = 0;
          posY += 150;
        }
      });

      arr.map((el) => {
        const { img, x, y } = el;

        img.onload = function () {
          ctx?.drawImage(img, x, y);
        };
      });

      setInterval(() => {
        if (ctx) ctx.fillStyle = 'white'
        ctx?.fillRect(0, 0, 445, 500)
        arr.map(el => {
          el.y -= 2
          if (el.y === -1300) {
            el.y = 510
          }
          ctx?.drawImage(el.img, el.x, el.y)

          if (ctx) {
            ctx.shadowColor = 'rgba(0,0,0,0.25)'
            ctx.shadowBlur = 5
            ctx.shadowOffsetX = 2
            ctx.shadowOffsetY = 5
          }


          if (mousePos[0] > el.x && mousePos[0] < el.x + 100 && mousePos[1] > el.y && mousePos[1] < el.y + 100) {
            if (ctx) {
              ctx.fillStyle = '#AEA6A6'
              ctx.font = '16px Montserrat'
              ctx.textAlign = 'center'
              // ctx.strokeStyle = 'white'
            }
            ctx?.fillText(el.name, el.x + 50, el.y + 132)
            // ctx?.beginPath();
            // ctx?.roundRect(el.x, el.y + 110, 100, 25, [14, 14, 14, 14]);
            // ctx?.stroke();
          }
        })
      }, 35)
    }
  }, []);

  return <canvas ref={ref} width={width} height={height} />;
};

export default TechCanvas;
