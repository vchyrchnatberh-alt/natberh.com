import * as React from "react"
import { SVGProps, memo } from "react"

const SvgComponent = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    width={32}
    height={32}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M25.333 6.667H6.667A2.667 2.667 0 0 0 4 9.333v13.334a2.667 2.667 0 0 0 2.667 2.666h18.666A2.667 2.667 0 0 0 28 22.667V9.333a2.667 2.667 0 0 0-2.667-2.666Z"
      stroke="#000"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="m4 9.333 12 8 12-8"
      stroke="#000"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const EmailIcon = memo(SvgComponent)
export default EmailIcon
