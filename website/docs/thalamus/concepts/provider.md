---
title: Provider
order: 10
---

# Provider

## Overview

A provider is an integration that operates a [runtime](/docs/thalamus/concepts/runtime). Examples are the [native provider](/docs/providers/native) for the native runtime and the [Dynamo provider](/docs/providers/dynamo) for the NVIDIA Dynamo runtime. A provider runs models on a runtime by translating core `Model` instances into runtime-specific resources. It reports the status of the models from the runtime back to the core API.

A provider is a standalone controller. It lives in its own repository, separate from the core. This keeps the core runtime-independent. New runtimes can be integrated by adding a provider.

## Provider Resource

A provider is described by the `Provider` resource in the `core.thalamus.cloud/v1alpha1` API group. It is cluster-scoped. Its `spec.providerID` identifies the provider, for example `native` or `dynamo`. See the [Core API Reference](/docs/thalamus/reference/core-api) for the full resource.

## Provider Contract

A provider implements the core contract. The contract is defined by the core API. A provider must:

- Translate core [`Model`](/docs/thalamus/concepts/model) resources into runtime-specific resources.
- Fill the `inferencePoolRef` in the core `Model` status. It references the `InferencePool` that serves the model.
- Report the status of each model back to the core API.

See [Provider Architecture](/docs/thalamus/provider-architecture) for the design. See [Providers](/docs/providers/) for the available providers.
