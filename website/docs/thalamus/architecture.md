---
title: Architecture
order: 10
---

# Architecture

Thalamus is a Kubernetes-native LLM inference service. It consists of a provider-independent core and providers that run models on a specific runtime.

It requires an AI-enabled Kubernetes cluster, for example one provided by [Gardener](https://gardener.cloud/). Model weights are stored in an object store, container images in an OCI registry. Operations tooling is built in via industry-standard exporters and custom extensions.

![High-level architecture](./img/high-level-architecture.png)

The diagram shows Thalamus with the native runtime (llm-d and vLLM behind the Gateway API inference extension). Other runtimes take its place in the same stack.

## Core and providers

The core defines what to serve. A `Model` describes the weights, the inference engine, and the `Provider` that runs it. Users interact with core `Model`s only, regardless of the runtime underneath.

A provider is a standalone controller that translates core `Model`s into the resources of one runtime and reports the status back. New runtimes are added as new providers, without changes to the core:

- **Native.** vLLM and llm-d. See the [native runtime architecture](https://thalamus-ai.github.io/provider-native/main/concepts/runtime).
- **NVIDIA Dynamo.** The first external provider, in development.

## Inference API

A single OpenAI-compatible HTTP endpoint serves all clients. Other standards, such as Anthropic Messages, are also supported. Thalamus does not route traffic itself, but integrates with a gateway data plane, [agentgateway](https://agentgateway.dev) by default. Every ready `Model` is exposed under this endpoint and listed in `/v1/models`.

See [Gateway Integrations](/docs/guides/gateway-integrations) for how to access the models.

## Infrastructure

- **GPU operators.** NVIDIA, AMD, and Intel operators install drivers and expose accelerators as schedulable resources.
- **GardenLinux.** The host operating system on the cluster nodes.
- **metal-api and wire-api.** Lifecycle of the physical machines and the data-center network underneath Kubernetes.
- **Multi-vendor hardware.** Commodity servers from multiple vendors with accelerators from NVIDIA, AMD, and Intel.

## Platform services

- **Keppel.** OCI registry for container images and the LLM catalog.
- **Ceph.** Object store for model weights.
- **Cortex.** GPU scheduling, including gang scheduling for multi-GPU model instances.
- **Gardener.** Managed Kubernetes that provisions and operates the AI-enabled clusters.

## Operations

Metrics, logs, and traces flow through Prometheus, OpenSearch, and OpenTelemetry. Infrastructure and inference signals are surfaced through industry-standard exporters and custom extensions:

- **nvidia-smi exporter**: GPU utilization, memory, temperature, power
- **node-exporter**: host-level CPU, memory, disk, network
- **redfish exporter**: hardware/BMC metrics
- **custom exporters**: inference-specific metrics

## Confidential computing

For workloads that require strong data isolation, Thalamus supports GPU confidential computing. Model weights are sealed inside an attested GPU boundary, isolated from the operator and co-tenants. Customer prompts and context are processed inside the same boundary. This enables:

- **Partner weight protection.** Proprietary weights can be deployed to infrastructure the model owner does not control.
- **Restricted-data inference.** Data that cannot leave a controlled boundary can still be processed.

## Deployment topologies

The same stack runs in two topologies:

- **Datacenter.** Full stack co-located in a managed Kubernetes cluster.
- **Satellite.** Air-gapped subset of the stack at the edge. The satellite carries its own OCI registry, inference gateway, model instances, and monitoring; the central datacenter retains the source-of-truth registry, object store, model catalog, and identity provider.

## Related

- [Provider Architecture](./provider-architecture)
- [Getting Started](/docs/getting-started/)
- [Native runtime architecture](https://thalamus-ai.github.io/provider-native/main/concepts/runtime)
