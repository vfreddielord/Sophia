import { useState } from "react";
import LockScreen from "./LockScreen";
import ValentineFlow from "./ValentineFlow";

export default function App() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <div className="bg-black min-h-screen">
      {!unlocked ? (
        /* The onProceed from LockScreen must call setUnlocked(true) */
        <LockScreen onUnlock={() => setUnlocked(true)} />
      ) : (
        <ValentineFlow />
      )}
    </div>
  );
}