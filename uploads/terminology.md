# Terminology — Leonis IDP

## Document Purpose

Defines the canonical terminology used across all UX documentation, UI labels, error messages, and interface text. This glossary ensures semantic consistency. Every label, heading, button, placeholder, and message in the UI must use these exact terms.

---

## Entity Terminology

### Developer

A registered user of the Leonis platform. Authenticated via GitHub OAuth. Has exactly one Role at all times.

- **Singular:** Developer
- **Plural:** Developers
- **Identifier display:** GitHub username + avatar
- **Status values (display):** Active, Inactive
- **Role values (display):** Developer, Tech Lead, Manager, Admin

**Never use:** User, Account, Member (for standalone developer)

### Team

An organizational unit that owns one or more Applications. Created by a Manager or higher.

- **Singular:** Team
- **Plural:** Teams
- **Member action:** Add Member, Remove Member
- **Never use:** Group, Squad, Org

### Application

A top-level software product owned by a Team. Contains one or more Services.

- **Singular:** Application
- **Plural:** Applications
- **Identifier display:** Name + Slug (monospace)
- **Lifecycle values (display):** Active, Maintained, Archived
- **Never use:** App (only in UI brevity contexts), Project, Workspace

### Service

A deployable software component within an Application. Has a specific type and language.

- **Singular:** Service
- **Plural:** Services
- **Type values (display):** REST API, Frontend (Complex), Landing Page, Mobile (Cross-Platform), Mobile (iOS), Mobile (Android), Worker, ML Model
- **Language values (display):** Go, Python, TypeScript, Dart, Swift, Kotlin
- **Status values (display):** Provisioning, Active, Degraded, Inactive
- **Never use:** Microservice, App (for service), Component

### Environment

An isolated deployment target for a Service. Has a type (Test or Production) and cloud configuration.

- **Singular:** Environment
- **Plural:** Environments
- **Type values (display):** Test, Production
- **Cloud Provider values (display):** GCP, AWS
- **Compute Status values (display):** Provisioning, Active, Degraded, Inactive
- **Never use:** Env (except in env variable context), Stage, Deployment Target

### Cloud Resource

A cloud infrastructure resource (database, storage, queue, etc.) attached to a Service.

- **Singular:** Cloud Resource
- **Plural:** Cloud Resources
- **Type values (display):** SQL Database, NoSQL Database, Object Storage, Message Queue, Cache, CDN
- **Scope values (display):** Test, Production
- **Status values (display):** Provisioning, Active, Detached, Destroying, Destroyed
- **Actions:** Attach, Detach, Destroy
- **Never use:** Database (generic), Resource (ambiguous)

### Environment Resource (Wiring)

The connection between a Cloud Resource and a specific Environment. Generates an environment variable.

- **Singular:** Resource Wiring
- **Plural:** Resource Wirings
- **Wiring Status values (display):** Provisioning, Active, Failed
- **Key field display:** ENV_VAR_NAME (monospace)
- **Never use:** Link, Binding (use Wiring consistently)

### Network Policy Rule

A firewall rule that controls ingress/egress traffic between Environments.

- **Singular:** Network Policy Rule
- **Plural:** Network Policy Rules
- **Direction values (display):** Ingress, Egress
- **Protocol values (display):** TCP, UDP, All Protocols
- **Never use:** Firewall Rule, Security Group Rule

### Service Version

A deployable artifact built from a specific branch of a Service's repository.

- **Singular:** Version
- **Plural:** Versions
- **Context qualifier:** Service Version (to distinguish from Library Version)
- **Increment values (display):** Major, Minor, Patch
- **Build Status values (display):** Pending, Building, Ready, Failed
- **Allowed Environments values (display):** All Environments, Test Only
- **Never use:** Build (for the version entity), Release (for non-main versions)

### Deployment

An operation that applies a Service Version to an Environment.

- **Singular:** Deployment
- **Plural:** Deployments
- **Status values (display):** Running, Succeeded, Failed, Rolled Back
- **Action verb:** Trigger Deployment
- **Never use:** Deploy (as a noun), Push, Release

### Rollback

An operation that reverts a Service in an Environment to a previously successful Deployment.

- **Singular:** Rollback
- **Plural:** Rollbacks
- **Action verb:** Trigger Rollback
- **Never use:** Revert, Undo

### Library

A shared code package registered in the Leonis library registry under the `@leonis` scope.

- **Singular:** Library
- **Plural:** Libraries
- **Scope display:** @leonis/[name]
- **Status values (display):** Active, Deprecated
- **Never use:** Package, Module

### Library Implementation

A language-specific implementation of a Library.

- **Singular:** Implementation
- **Plural:** Implementations
- **Display pattern:** "@leonis/[library-name] · [Language]"
- **Never use:** SDK, Client

### Library Version

A published release of a Library Implementation artifact.

- **Singular:** Library Version
- **Plural:** Library Versions
- **Context qualifier:** Library Version (distinct from Service Version)
- **Status values (display):** Stable, Beta, Deprecated
- **Never use:** Release (for beta/deprecated), Build

### Permission Grant

An explicit permission assignment for a Developer, scoped to a level.

- **Singular:** Permission Grant
- **Plural:** Permission Grants
- **Scope values (display):** Global, Team-Scoped, Application-Scoped
- **Effect values (display):** Grant, Revoke
- **Never use:** ACL Entry, Access Rule

---

## Action Terminology

| Action | UI Label | Context |
|--------|----------|---------|
| Create Application | "New Application" | Application list CTA |
| Create Service | "New Service" | Application detail CTA |
| Create Environment | "New Environment" | Service detail CTA |
| Attach Cloud Resource | "Attach Resource" | Service detail |
| Wire resource to environment | "Wire to Environment" | Cloud Resource detail / Environment detail |
| Create Service Version | "Create Version" | Service deployments tab |
| Trigger Deployment | "Deploy" | Version ready state / Deployments tab |
| Trigger Rollback | "Rollback to this" | Previous successful deployment |
| Deprecate Library | "Deprecate" | Library detail (Admin) |
| Deprecate Library Version | "Deprecate" | Library Version (Admin) |
| Destroy Cloud Resource | "Destroy Resource" | Cloud Resource (Manager+) |
| Detach Cloud Resource | "Detach from Service" | Cloud Resource (Manager+) |
| Archive Application | "Archive Application" | Application lifecycle advance |
| Change developer role | "Change Role" | Developer detail (Manager+) |
| Deactivate developer | "Deactivate" | Developer detail (Admin) |
| Create Permission Grant | "Grant Permission" | Permissions (Manager+) |
| Revoke Permission Grant | "Revoke" | Permission Grant (Manager+) |

---

## Status Terminology

### Display Mapping (Backend → Frontend Label)

| Backend Value | Frontend Display |
|--------------|-----------------|
| PROVISIONING | Provisioning |
| ACTIVE | Active |
| DEGRADED | Degraded |
| INACTIVE | Inactive |
| BUILDING | Building |
| PENDING | Pending |
| READY | Ready |
| FAILED | Failed |
| RUNNING | Running |
| SUCCESS | Succeeded |
| ROLLED_BACK | Rolled Back |
| DESTROYED | Destroyed |
| DESTROYING | Destroying |
| DETACHED | Detached |
| ARCHIVED | Archived |
| MAINTAINED | Maintained |
| DEPRECATED | Deprecated |
| STABLE | Stable |
| BETA | Beta |

---

## Permission Terminology

### Display Names for Permissions

| Permission Key | Display Label |
|--------------|--------------|
| create-project | Create Applications |
| create-service | Create Services & Environments |
| attach-cloud-resource | Attach Cloud Resources |
| deploy:dev | Deploy to Test |
| deploy:prod | Deploy to Production |
| view-logs | View Logs |
| view-metrics | View Metrics |
| run-migration | Run Migrations |
| manage-team-members | Manage Team Members |
| approve-pull-request | Approve Pull Requests |
| detach-cloud-resource | Detach Cloud Resources |
| destroy-cloud-resource | Destroy Cloud Resources |
| delete-project | Delete Applications |
| delete-service | Delete Services |
| delete-environment | Delete Environments |
| create-team | Create Teams |
| delete-team | Delete Teams |
| manage-permissions | Manage Permissions |
| assign-roles | Assign Roles |
| manage-idp-settings | Manage IDP Settings |
| manage-cloud-providers | Manage Cloud Providers |
| manage-registry | Manage Library Registry |
| view-platform-audit-logs | View Audit Logs |
| manage-idp-users | Manage Developers |

---

## Field Label Terminology

| Field | Display Label | Format |
|-------|-------------|--------|
| `id` | ID | Monospace UUID |
| `name` | Name | Text |
| `slug` | Slug | Monospace `[a-z0-9-]+` |
| `github_username` | GitHub Username | Text with @ prefix |
| `avatar_url` | Avatar | Image |
| `role` | Role | Badge |
| `status` | Status | Status badge |
| `lifecycle` | Lifecycle | Status badge |
| `compute_status` | Compute Status | Status badge |
| `wiring_status` | Wiring Status | Status badge |
| `build_status` | Build Status | Status badge |
| `cloud_provider` | Cloud Provider | Logo + text |
| `region` | Region | Text |
| `vpc_cidr` | VPC CIDR | Monospace |
| `type` | Type | Badge or text |
| `language` | Language | Language icon + text |
| `semver` | Version | Monospace |
| `increment` | Increment Type | Badge (Major/Minor/Patch) |
| `branch` | Branch | Monospace |
| `commit_sha` | Commit | Monospace (first 8 chars) |
| `artifact_url` | Artifact URL | Monospace link |
| `env_var_name` | Environment Variable | Monospace |
| `expires_at` | Expires | Relative time |
| `created_at` | Created | Relative time |
| `triggered_at` | Triggered | Relative time |
| `completed_at` | Completed | Relative time |
| `published_at` | Published | Relative time |

---

## UI Copy Standards

### Empty States

Pattern: "[Entity type] description." + CTA button

Examples:
- "No services have been created for this application yet." → [New Service]
- "No environments exist for this service." → [New Environment]
- "No deployments have been triggered yet." → [Deploy]
- "No library implementations added." → [Add Implementation]
- "No members have been added to this team." → [Add Member]
- "No permission grants found." → [Grant Permission]
- "No network policy rules defined." → [Add Rule]

### Confirmation Dialogs

Pattern: "[Action]?" heading + consequence statement + CTA

Example — Delete Service:
- Title: "Delete Service?"
- Body: "Deleting [Service Name] will remove all its environments, cloud resource wirings, and deployment history. This action cannot be undone."
- Buttons: [Cancel] [Delete Service] (danger)

Example — Destroy Cloud Resource:
- Title: "Destroy Cloud Resource?"
- Body: "Destroying [Resource Name] will permanently remove it from your cloud provider. Type DESTROY to confirm."
- Input: type-to-confirm field
- Buttons: [Cancel] [Destroy] (danger, disabled until "DESTROY" typed)

### Loading States

- List loading: Skeleton rows (5 rows minimum)
- Detail loading: Skeleton layout matching actual layout
- Action in progress: Button shows spinner + "Processing..." label, disabled
- Async provision: Inline status badge shows "Provisioning" with animated dot
