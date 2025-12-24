import * as React from "react";
import type { JSX } from "react/jsx-runtime";
const Heart = (
  props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>
) => (
  <svg
    width={13}
    height={11}
    viewBox="0 0 13 11"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M5.61598 10.6347C6.16294 10.9716 6.83706 10.9716 7.38402 10.6347C9.1615 9.5397 13 6.77384 13 3.30787C13 2.43057 12.6445 1.5892 12.0117 0.96885C11.379 0.34851 10.5207 0 9.6258 0C7.44592 0 6.5 1.8452 6.5 1.8452C6.5 1.8452 5.55408 0 3.37415 0C2.47927 0 1.62104 0.34851 0.98827 0.96885C0.35549 1.5892 0 2.43057 0 3.30787C0 6.77384 3.83848 9.5397 5.61598 10.6347Z"
      fill="#E6842E"
    />
  </svg>
);
export default Heart;
