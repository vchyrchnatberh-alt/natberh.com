import * as React from "react"
import { SVGProps, memo } from "react"

const SvgComponent = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    width={25}
    height={25}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M19.792 5.208H5.208c-1.15 0-2.083.933-2.083 2.084v10.416c0 1.151.933 2.084 2.083 2.084h14.584c1.15 0 2.083-.933 2.083-2.084V7.293c0-1.15-.933-2.083-2.083-2.083Z"
      stroke="#EB5757"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="m3.125 7.292 9.375 6.25 9.375-6.25"
      stroke="#EB5757"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const InputEmailIconRed = memo(SvgComponent)
export default InputEmailIconRed
