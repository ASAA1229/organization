# Organization Architecture

## Ecosystem Architecture

The ecosystem diagram image is not stored in this repository (NOT_YET_AVAILABLE). See [docs/architecture/ECOSYSTEM_ARCHITECTURE.md](../docs/architecture/ECOSYSTEM_ARCHITECTURE.md) for the maintained architecture.

*The diagram (to be added) shows the six repositories, shared services (Identity, API Gateway, Event Bus) and the native client layer.*

## Shared Data Architecture

- **Identity Service** – Keycloak instance managed by `Configuration`.
- **API Gateway** – FastAPI gateway exposing unified contract.
- **Event Bus** – Pub/Sub (Kafka/Redis) used for cross‑repo events.
- **Data Stores** – Separate databases per repo; logical data‑ownership documented in `SHARED_DATA_ARCHITECTURE.md`.
