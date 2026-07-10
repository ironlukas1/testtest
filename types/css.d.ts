import "react";

// The hero and craft sections drive their geometry from CSS custom properties
// (--mx, --my, --bs, --rot) set inline. React's CSSProperties rejects them by default.
declare module "react" {
  interface CSSProperties {
    [key: `--${string}`]: string | number | undefined;
  }
}
