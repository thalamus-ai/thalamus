---
title: Architecture
order: 10
---

# Architecture

## Overview

Thalamus is a Kubernetes-native LLM inference service. It consists of a provider-independent core and providers that run models on a specific runtime.

It runs on any Kubernetes cluster, for example one provided by [Gardener](https://gardener.cloud/). Model weights are stored in an object store, container images in an OCI registry. Thalamus' Custom Resource Definitions bundle these together as a model catalog. Operations tooling is built in via industry-standard exporters and custom extensions.

## Planes

```mermaid
flowchart TB
  subgraph k8s[Kubernetes cluster]
    subgraph core[Core plane]
      M1(Model 1)
      M2(Model 2)
      M3(Model 3)
      GW(Gateway controller)
    end
    subgraph prov[Provider plane]
      PA(Provider A)
      PB(Provider B)
      RA(Runtime A)
      %% Invisible node. Stretches the provider plane to the width of the core plane.
      SP("<div style='width:345px'></div>")
    end
  end
  subgraph env["Other environments (e.g. bare metal)"]
    AN("Other environments (e.g. bare metal)")
    RB(Runtime B)
  end
  M1 --> PA
  M2 --> PA
  M3 --> PB
  PA --> RA
  PB --> RB
  %% Invisible node. Sizes the environment box to the width of its label.
  AN ~~~ RB
  style AN fill:none,stroke:none,color:transparent
  style SP fill:none,stroke:none,color:transparent
```

The system splits into two planes. The core plane owns the `Model` and `Provider` API and runtime-independent controllers, such as the gateway controller. The provider plane owns one translation controller per runtime. Providers translate core `Models` into runtime-specific resources and report status back to the core.
Both the core components and providers run inside the Kubernetes cluster. The runtimes do not have to run in Kubernetes.

## Model Lifecycle

```mermaid
flowchart TB
  OP(Operator) -->|defines| M(Model and Provider)
  M -->|matches providerID| P(Provider controller)
  P -->|translates into| R(Runtime resources)
  P -->|reports status| M
  M -->|ready model| G(Gateway)
  G -->|OpenAI endpoint| C(Client)
```

An operator defines a `Model` and a `Provider`. The provider whose `spec.providerID` matches translates the `Model` into runtime resources. It reports status back to the core `Model`. Once the model is ready, the gateway controller wires it into the gateway. The gateway serves the model through an OpenAI-compatible endpoint.

## Inference API

A single OpenAI-compatible HTTP endpoint serves all clients. Other standards, such as Anthropic Messages, are also supported. Thalamus does not route traffic itself, but integrates with a gateway data plane. Thalamus natively supports agentgateway as the data plane, with other integrations following in the future.

See [Gateway Integrations](/docs/guides/gateway-integrations) for how to access the models.

## Related

- [API Reference](/docs/thalamus/reference/core-api): the `core.thalamus.cloud/v1alpha1` API.
- [Getting Started](/docs/getting-started/)
- [Native runtime architecture](https://thalamus-ai.github.io/provider-native/main/concepts/runtime)
