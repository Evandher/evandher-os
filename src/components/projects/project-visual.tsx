import type { Project } from "@/lib/content";
import { Localized } from "@/components/interactive/language";
export function ProjectVisual({ variant }: { variant: Project["cover"] }) {
  return (
    <Localized>
      <div className={`project-visual visual-${variant}`} aria-hidden="true">
        {variant === "amirra" ? (
          <>
            <div className="recipe-card">
              <span className="visual-mono">AMIRRA / PRODUCTION LOGIC</span>
              <div className="recipe-title">
                A recipe for
                <br />
                <em>better decisions.</em>
              </div>
              <div className="recipe-flow">
                <span>Ingredients</span>
                <i />
                <span>Recipe</span>
                <i />
                <span>Batch</span>
              </div>
              <div className="recipe-base">
                <span>Cost.</span>
                <span>Yield.</span>
                <span>Margin.</span>
              </div>
            </div>
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
          </>
        ) : variant === "moneyflow" ? (
          <div className="finance-visual">
            <span className="visual-mono">MONEYFLOW / FINANCIAL CLARITY</span>
            <div className="finance-word">
              Make sense
              <br />
              of every move<span>.</span>
            </div>
            <div className="finance-ledger">
              {["Accounts", "Transactions", "Classification"].map(
                (label, index) => (
                  <div key={label}>
                    <span>0{index + 1}</span>
                    <strong>{label}</strong>
                    <i />
                  </div>
                ),
              )}
            </div>
          </div>
        ) : variant === "pi-control-center" ? (
          <div className="terminal-visual">
            <div>
              <i />
              <i />
              <i />
              <span>pi-control-center</span>
            </div>
            <p>
              <span>~</span> infrastructure, within reach.
            </p>
            <pre>
              {
                "services/\n  ├─ management\n  ├─ monitoring\n  └─ control\n\nPython · FastAPI · Linux"
              }
            </pre>
            <span className="terminal-cursor">_</span>
          </div>
        ) : (
          <div className="os-visual">
            <span className="visual-mono">PERSONAL ENGINEERING SPACE</span>
            <span className="os-monogram">
              ea<span>_</span>
            </span>
            <span className="visual-mono">A work in continuous progress.</span>
          </div>
        )}
      </div>
    </Localized>
  );
}
