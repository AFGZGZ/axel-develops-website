import { HashRouter, Routes, Route } from "react-router-dom";
import Background from "./components/background/Background";
import Home from "./pages/Home";
import OutOfTabsPrivacy from "./pages/oot/Privacy";
import YsttPrivacy from "./pages/ystt/Privacy";

export default function App() {
  return (
    <div className="bg-transparent text-white font-[Archivo]">
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/oot/privacy" element={<OutOfTabsPrivacy />} />
          <Route path="/ystt/privacy" element={<YsttPrivacy />} />
        </Routes>
      </HashRouter>
      <Background />
      {/* GLOBAL GRADIENT */}
      <div className="pointer-events-none fixed inset-0 z-0">
        {/* <div className="h-[200vh] w-full bg-[linear-gradient(to_bottom,rgba(0,0,0,0)_0%,rgba(0,0,0,0.2)_30%,rgba(0,0,0,0.6)_60%,rgba(0,0,0,0.95)_100%)]" /> */}
        <div className="h-[300vh] md:h-[200vh] w-full bg-[linear-gradient(to_bottom,rgba(0,0,0,0)_0%,rgba(0,0,0,0.2)_30%,rgba(0,0,0,0.6)_60%,rgba(0,0,0,0.95)_100%)]" />
      </div>
    </div>
  );
}
