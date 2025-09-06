import { memo } from "react";

function Wrapper({ children }) {
  console.log("wrapper");
  return <>{children}</>;
}
// export const MemoizedChild = memo(Wrapper);
export default memo(Wrapper);
