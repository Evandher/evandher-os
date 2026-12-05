import { Localized } from "@/components/interactive/language";
import { Braces, Database, Server, Globe2, Workflow } from "lucide-react";
export function ArchitectureVisual() {
  return (
    <Localized>
      <div
        className="architecture-visual"
        role="img"
        aria-label="Conceptual engineering map connecting an interface, business logic, data and infrastructure. An illustration of engineering disciplines, not a project architecture."
      >
        <div className="visual-topline">
          <span>
            <span className="small-square" />
            ENGINEERING / CONNECTED
          </span>
          <span>EA.SYS</span>
        </div>
        <div className="architecture-canvas">
          <svg
            viewBox="0 0 480 380"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id="dots"
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="1" cy="1" r="1" fill="currentColor" />
              </pattern>
            </defs>
            <rect width="480" height="380" fill="url(#dots)" opacity="0.2" />
            <g fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M240 110V68H92V126M240 110V68H388V126M192 190H92V242M288 190H388V242M240 228V318H388V295M240 318H92V295" />
              <circle cx="240" cy="68" r="3" fill="currentColor" />
              <circle cx="240" cy="318" r="3" fill="currentColor" />
            </g>
          </svg>
          <div className="system-core">
            <Braces size={34} strokeWidth={1.3} aria-hidden="true" />
            <span>evandher.os</span>
            <small>THINK · BUILD · REFINE</small>
          </div>
          <div className="system-node node-interface">
            <Globe2 size={19} aria-hidden="true" />
            <span>Interface</span>
          </div>
          <div className="system-node node-logic">
            <Workflow size={19} aria-hidden="true" />
            <span>Logic</span>
          </div>
          <div className="system-node node-data">
            <Database size={19} aria-hidden="true" />
            <span>Data</span>
          </div>
          <div className="system-node node-infra">
            <Server size={19} aria-hidden="true" />
            <span>Infrastructure</span>
          </div>
        </div>
        <div className="visual-bottomline">
          <span>FROM IDEA TO SYSTEM.</span>
          <span className="muted">Conceptual map</span>
        </div>
      </div>
    </Localized>
  );
}
