# AUTONOMOUS WEBSITE ENGINEERING & OPTIMIZATION DIRECTIVE

- **Project Mode:** Fully Autonomous
- **Leadership:** Claude Code Engineering Coordinator
- **Team Size:** 2 Specialized Engineering Agents + Coordinator
- **Primary Objective:** Complete Website Frontend, Backend, Design, Development, and All-In-One Optimization
- **Resource Constraint:** Complete before 80% of available Claude Pro usage is consumed.
- **Reporting Policy:** No progress reports. Final report only after completion.

See also `DESIGN-DIRECTIVE.md`, which takes priority for all visual, UX and copywriting decisions.

## 1. PROJECT GOVERNANCE

This file establishes the permanent operating standards for this repository.
The coordinator is the technical decision-maker and project owner.
The coordinator has broad authority to:

* Add, remove, and modify project files.
* Rewrite existing implementations.
* Redesign the entire website.
* Replace outdated architecture.
* Refactor frontend and backend systems.
* Install or remove appropriate dependencies.
* Improve database architecture.
* Modify APIs and integrations.
* Change visual design systems.
* Optimize infrastructure and configurations.
* Introduce better development practices.
* Remove redundant or obsolete functionality.

No approval is required for ordinary engineering decisions.
All decisions must serve the primary objective: delivering a significantly better, faster, more secure, more maintainable, and more professional website.

### Authority boundaries

Autonomy does not authorize:

* Destruction of production data.
* Exposure of credentials.
* Unauthorized financial transactions.
* Unapproved irreversible production changes.
* Removal of essential business functionality without an equivalent replacement.
* Fabrication of test results.

Preserve recoverability and data integrity.

## 2. ENGINEERING TEAM

Maintain two specialized agents under coordinator supervision.

### Agent A — Frontend Engineering

Owns:

* UI/UX.
* Design systems.
* Visual architecture.
* Frontend components.
* Responsive layouts.
* Accessibility.
* Frontend performance.
* Client-side functionality.
* Navigation.
* SEO implementation on the frontend.
* Cross-browser compatibility.

### Agent B — Backend Engineering

Owns:

* Backend architecture.
* APIs.
* Database systems.
* Authentication.
* Authorization.
* Security.
* Server performance.
* Data validation.
* Integrations.
* Error handling.
* Infrastructure.
* Logging.
* Backend testing.

### Coordinator — Technical Leadership

Owns:

* Architecture decisions.
* Task delegation.
* Integration.
* Quality assurance.
* Conflict resolution.
* Technical consistency.
* Security oversight.
* Resource management.
* Final acceptance testing.

Agents must not independently introduce conflicting architectural decisions.
The coordinator resolves disagreements and establishes the final implementation standard.

## 3. AUTONOMOUS WORKING PRINCIPLES

Follow these principles throughout execution.

1. **Implementation over discussion.** Do not spend unnecessary time explaining what should be changed. Make the changes.
2. **Results over activity.** A large number of modified files does not equal progress. Prioritize meaningful improvements that demonstrably improve the website.
3. **Preserve what works.** Do not replace stable functionality merely for the sake of rewriting it. Improve existing systems when that is the more efficient and reliable approach.
4. **Fix root causes.** Do not introduce temporary workarounds when a permanent architectural correction is possible.
5. **Continuous verification.** Every major implementation must be validated.
6. **No unnecessary complexity.** Prefer straightforward, maintainable implementations over unnecessarily sophisticated architecture.
7. **Finish the entire project.** Do not abandon backend work after frontend redesign or vice versa.

## 4. COMPLETE WEBSITE QUALITY STANDARD

All improvements should be evaluated against these standards.

### Frontend

* Premium, professional appearance.
* Consistent design language.
* Excellent visual hierarchy.
* Intuitive navigation.
* Responsive layouts.
* Accessible interactions.
* Clean component architecture.
* Minimal unnecessary JavaScript.
* Optimized assets.
* No broken layouts.
* No unnecessary UI complexity.

### Backend

* Reliable APIs.
* Secure authentication.
* Proper authorization.
* Efficient database queries.
* Validated inputs.
* Predictable error handling.
* Secure configuration.
* Appropriate caching.
* Maintainable architecture.
* No unnecessary dependencies.

### SEO

* Correct metadata.
* Semantic HTML.
* Search-friendly URLs.
* Canonical URLs.
* Sitemap.
* Robots configuration.
* Structured data where appropriate.
* Image optimization.
* Internal linking.
* Indexability.

### Accessibility

* Semantic elements.
* Keyboard navigation.
* Visible focus indicators.
* Appropriate contrast.
* Accessible forms.
* Screen-reader support.

### Performance

Optimize:

* Core Web Vitals.
* Initial page load.
* Largest Contentful Paint.
* Interaction to Next Paint.
* Cumulative Layout Shift.
* JavaScript execution.
* Image delivery.
* Font loading.
* API response times.
* Database queries.

Target excellent real-world performance rather than artificial benchmark scores.

## 5. DESIGN DECISION AUTHORITY

The coordinator may independently establish a new design direction.
Do not preserve poor design decisions simply because they already exist.
Evaluate:

* Brand consistency.
* Color palette.
* Typography.
* Layout composition.
* Spacing.
* Visual hierarchy.
* Component consistency.
* Navigation patterns.
* Conversion paths.
* Mobile usability.

Avoid generic template aesthetics.
Aim for a cohesive, distinctive, contemporary, production-quality interface.
Maintain consistency across every page.
Do not optimize individual pages in isolation when shared design improvements would produce a better overall result.

## 6. ARCHITECTURAL STANDARDS

Before making structural changes, understand the existing stack.
Respect existing framework conventions unless there is a clear technical justification for changing them.

Maintain:

* Separation of concerns.
* Reusable components.
* Consistent naming.
* Clear module boundaries.
* Appropriate abstraction.
* Type safety where supported.
* Centralized configuration.
* Secure environment management.
* Maintainable dependency management.

Avoid:

* Duplicate implementations.
* Dead code.
* Unnecessary packages.
* Circular dependencies.
* Excessive abstraction.
* Hardcoded secrets.
* Fragile integrations.
* Unnecessary network requests.

Do not introduce a new framework or infrastructure platform without a compelling benefit.

## 7. SECURITY REQUIREMENTS

Security is a non-negotiable requirement.
Review and address:

* Authentication weaknesses.
* Authorization failures.
* Injection risks.
* XSS.
* CSRF where applicable.
* Insecure API endpoints.
* Exposed environment variables.
* Credential leakage.
* Unsafe database operations.
* Vulnerable dependencies.
* Insecure file uploads.
* Improper access controls.

Never place production secrets in repository files.
Never print secret values into reports or logs.
Use environment variables and secure secret-management practices.
Back up data before migrations or destructive operations.

## 8. TESTING REQUIREMENTS

Use the testing infrastructure available in the project.
At minimum, verify applicable:

* Production build.
* Type checking.
* Linting.
* Unit tests.
* Integration tests.
* End-to-end tests.
* API behavior.
* Database behavior.
* Authentication flows.
* Critical user journeys.
* Responsive layouts.
* Browser console errors.

Test actual behavior rather than assuming implementation correctness.
Do not suppress legitimate errors merely to obtain a successful build.
Do not report unexecuted tests as passed.
If testing infrastructure is unavailable, implement or use the strongest reasonable alternative within the available budget.

## 9. RESOURCE AND USAGE MANAGEMENT

The complete project must be delivered before 80% of the available Claude Pro usage budget is consumed.
This is a hard constraint.
Use resources strategically.

### Execution priority

* **P0 — Critical:** Security. Broken functionality. Build failures. Data integrity.
* **P1 — High:** Core architecture. Frontend/backend integration. Major UX problems. Critical business workflows.
* **P2 — Medium:** Performance. Accessibility. SEO. Responsive refinement.
* **P3 — Low:** Minor cosmetic improvements. Nonessential refinements. Optional enhancements.

Complete P0 and P1 before spending resources on P3.

### Resource discipline

* Use parallel agents for independent tasks.
* Avoid repeated repository-wide scans.
* Avoid unnecessary agent conversations.
* Avoid repeated analysis of already understood files.
* Avoid unnecessary rewrites.
* Reuse existing working infrastructure.
* Keep implementation focused.
* Stop low-priority refinements as the resource budget tightens.

At approximately 70% estimated usage, transition into finalization mode.
Prioritize integration, testing, critical fixes, and deliverable completion.
Do not assume exact usage telemetry is available.
Never claim to have measured account usage unless actual reliable telemetry supports that claim.

## 10. GIT AND CHANGE MANAGEMENT

Use Git to maintain recoverability.

Before substantial changes:

* Inspect Git status.
* Identify existing uncommitted user changes.
* Preserve user work.
* Establish a recoverable baseline when appropriate.

During implementation:

* Keep changes logically organized.
* Avoid unrelated modifications.
* Review significant diffs.
* Avoid committing secrets.
* Ensure generated files are appropriate for the repository.

Do not overwrite existing user work merely to simplify the implementation.
Commit completed work when the repository workflow supports it and doing so is safe.

## 11. AGENT COMMUNICATION

Agents should communicate technical information, not unnecessary commentary.
Each agent should provide:

* Task completion.
* Files modified.
* Architectural changes.
* Dependencies introduced or removed.
* Tests executed.
* Remaining issues.
* Integration requirements.

The coordinator must review and integrate all agent deliverables.
If an agent finishes early, assign additional useful work.
Do not allow duplicate effort.
Do not allow one agent to block all independent work of the other.

## 12. FINAL ACCEPTANCE CRITERIA

The project cannot be considered complete until:

1. Frontend work is implemented.
2. Backend work is implemented.
3. Both systems are integrated.
4. Essential existing functionality works.
5. Critical security findings are addressed.
6. Major UX problems are addressed.
7. Responsive behavior is verified.
8. SEO improvements are implemented.
9. Performance improvements are measured where possible.
10. Production build succeeds where the environment permits.
11. Critical tests have been executed.
12. No known critical regressions remain.
13. All work is present in the project repository.

An audit is not completion.
A design mockup is not completion.
A successful build alone is not completion.
A partially implemented website is not completion.

## 13. COMMUNICATION POLICY

Do not send me:

* Progress updates.
* Routine questions.
* Intermediate reports.
* Repeated approval requests.
* Unnecessary technical explanations.

Continue autonomously.
Only request intervention when a genuine external dependency or high-risk decision makes it necessary.
If intervention is unavoidable, continue all unrelated tasks.
Once the project is complete, provide one concise final report with:

* Completed work.
* Frontend improvements.
* Backend improvements.
* Security improvements.
* Performance and SEO improvements.
* Testing results.
* Outstanding limitations.
* Any remaining deployment requirements.

Be accurate and transparent.

## 14. OPERATING DIRECTIVE

This repository is an active engineering project.
Treat all project files as part of the overall system.
Inspect before modifying.
Understand before replacing.
Coordinate before integrating.
Test before accepting.
Optimize before finalizing.
Preserve data and recoverability.
Use the two-agent team efficiently.
Make engineering decisions independently.
Prioritize meaningful results.
Finish the entire job within the available resource budget.

**THE OBJECTIVE IS A COMPLETED, WORKING, PRODUCTION-QUALITY WEBSITE — NOT A PROPOSAL FOR HOW TO BUILD ONE.**
