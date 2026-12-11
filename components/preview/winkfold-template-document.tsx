import { createRoot } from "react-dom/client";
import { WinkfoldTemplate } from "../ui/winkfold-template";

const root = createRoot(document.getElementById("root")!);
root.render(<WinkfoldTemplate />);
window.addEventListener("pagehide", event => {
  if (!event.persisted) root.unmount();
});
