import { Localized } from "@/components/interactive/language";
import { ButtonLink } from "@/components/ui";
export default function NotFound() {
  return (
    <Localized>
      <div className="error-page">
        <p className="eyebrow">404 / ROUTE NOT FOUND</p>
        <h1>
          A path still
          <br />
          unwritten.
        </h1>
        <p>
          This page doesn’t exist. There’s plenty to explore back in the main
          workspace.
        </p>
        <div className="hero-buttons">
          <ButtonLink href="/">Return home</ButtonLink>
          <ButtonLink href="/projects" secondary>
            Explore work
          </ButtonLink>
        </div>
      </div>
    </Localized>
  );
}
