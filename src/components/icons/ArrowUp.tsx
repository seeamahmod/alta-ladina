import { Icon, type IconProps } from "./Icon";

export const ArrowUpIcon = (props: IconProps) => (
  <Icon {...props}>
    <line x1="9" y1="2.75" x2="9" y2="15.25" />
    <polyline points="4.75 7 9 2.75 13.25 7" />
  </Icon>
);
