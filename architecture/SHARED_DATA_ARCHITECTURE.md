# Shared data architecture

## Purpose

Which repository is the system of record for each data domain, as recorded in `governance/registry/data-domains.json`. `node scripts/governance.mjs data-domains` prints the same data with the fields still undecided.

## Data domains

| Domain | System of record | Personal data | Producers / consumers (registry) |
|---|---|---|---|
| people | ASAA | yes | none recorded |
| finance | ASAA | no | none recorded |
| ecosystem-events | ASAA | no | produced by JARVIS, Templates, Portfolio |
| identities | Configuration | yes | consumed by ASAA, JARVIS, Portfolio |
| devices | JARVIS | yes | none recorded |
| templates-catalog | Templates | no | none recorded |
| profiles-media | Portfolio | yes | none recorded |
| dependency-policy | Configuration | no | consumed by organization |
| governance-registry | organization | no | consumed by Configuration, ASAA, JARVIS, Templates, Portfolio |

## Open decisions

For every domain the registry leaves the owner and the classification and correction/deletion fields undecided, and retention undecided for all but ecosystem-events. These are owner decisions; until they are made, no repository may claim a retention or deletion policy for shared data.

## Identity clients

`governance/registry/identity.json` lists the clients in Configuration's realm and the setting each project reads: ASAA (`asaa-portal`, `asaa-api-docs`, `asaa-api`, `asaa-identity-sync`), JARVIS (`jarvis-companion`, `jarvis-events`), Templates (`templates-web`, `templates-events`), Portfolio (`portfolio-admin`, `portfolio-events`). `node scripts/governance.mjs identity` compares them with each project's example configuration.
