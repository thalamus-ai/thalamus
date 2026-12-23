---
title: Runtime
order: 20
---

# Runtime

## Overview

The runtime is the serving platform that orchestrates inference resources, runs model servers, and routes requests to them. Examples are the [native runtime](https://thalamus-ai.github.io/provider-native/main/concepts/runtime), [NVIDIA Dynamo](https://docs.nvidia.com/dynamo/latest), and [KServe](https://kserve.github.io/website/).

## Runtime and Provider

Runtimes are standalone components that handle LLM inference requests and can operate independently of Thalamus core components. Each runtime is paired with a provider, which acts as a compatibility layer for the Thalamus ecosystem. This allows operators to define models generically using the [Model abstraction](/docs/thalamus/concepts/model). They can switch providers without changing the model.

See [Provider](/docs/thalamus/concepts/provider) for how runtimes and providers relate.
