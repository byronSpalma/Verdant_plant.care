import type { ReactNode } from "react";
import Svg, { Circle, Path } from "react-native-svg";
import { colors } from "@/theme";

export type IconName =
  | "leaf" | "home" | "search" | "scan" | "plants" | "drop"
  | "plus" | "sun" | "camera" | "arrow" | "bell" | "check" | "back";

type Props = { name: IconName; size?: number; strokeWidth?: number; color?: string };

export default function Icon({ name, size = 22, strokeWidth = 1.8, color = colors.forest }: Props) {
  const c = {
    fill: "none",
    stroke: color,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth,
  } as const;

  const paths: Record<IconName, ReactNode> = {
    leaf: (
      <>
        <Path {...c} d="M19.5 4.5C12 4.6 6.1 7.2 5.2 12.7c-.6 3.5 2.1 6.4 5.6 5.8 5.5-.9 8.1-6.8 8.7-14Z" />
        <Path {...c} d="M4 20c3-5.1 6.7-7.8 11.7-10" />
      </>
    ),
    home: (
      <>
        <Path {...c} d="m3.5 10.5 8.5-7 8.5 7" />
        <Path {...c} d="M5.5 9v11h13V9M9.5 20v-6h5v6" />
      </>
    ),
    search: (
      <>
        <Circle {...c} cx="10.5" cy="10.5" r="6.5" />
        <Path {...c} d="m15.5 15.5 5 5" />
      </>
    ),
    scan: (
      <>
        <Path {...c} d="M4 9V5a1 1 0 0 1 1-1h4M15 4h4a1 1 0 0 1 1 1v4M20 15v4a1 1 0 0 1-1 1h-4M9 20H5a1 1 0 0 1-1-1v-4" />
        <Circle {...c} cx="12" cy="12" r="3" />
      </>
    ),
    plants: (
      <>
        <Path {...c} d="M8.5 11C5 10.5 3.6 8.4 3.5 5c3.5.1 5.6 1.6 6 5M14.5 9c.2-3.6 2-5.4 5.5-5.5-.1 3.5-1.8 5.3-5.5 5.5Z" />
        <Path {...c} d="M12 15V9m-2.5 1 2.5 3m2.5-4L12 12" />
        <Path {...c} d="m6 14 1.5 7h9l1.5-7H6Z" />
      </>
    ),
    drop: <Path {...c} d="M12 3.5S6.5 9.7 6.5 14a5.5 5.5 0 1 0 11 0C17.5 9.7 12 3.5 12 3.5Z" />,
    plus: <Path {...c} d="M12 5v14M5 12h14" />,
    sun: (
      <>
        <Circle {...c} cx="12" cy="12" r="3.5" />
        <Path {...c} d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </>
    ),
    camera: (
      <>
        <Path {...c} d="M4 7.5h3l1.5-2h7l1.5 2h3v11H4v-11Z" />
        <Circle {...c} cx="12" cy="13" r="3.5" />
      </>
    ),
    arrow: <Path {...c} d="M5 12h14m-5-5 5 5-5 5" />,
    bell: (
      <>
        <Path {...c} d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 8.5h18C21 16 18 16 18 9Z" />
        <Path {...c} d="M10 21h4" />
      </>
    ),
    check: <Path {...c} d="m5 12 4.5 4.5L19 7" />,
    back: <Path {...c} d="m15 18-6-6 6-6" />,
  };

  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      {paths[name]}
    </Svg>
  );
}
