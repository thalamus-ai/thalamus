---
title: Providers
order: 40
---

# Providers

## Overview

A provider is an integration that runs models on a runtime. The core `Model` resource is translated into runtime-specific resources and its status is reported back.

Providers are described by the `Provider` resource in the `core.thalamus.cloud/v1alpha1` API group. See [Provider](/docs/thalamus/concepts/provider) for the concept and [Provider Architecture](/docs/thalamus/provider-architecture) for the design.

## Available Providers

- [Provider Native (llm-d)](/docs/providers/native): the provider for the native runtime based on [llm-d](https://llm-d.ai).
- [Provider Dynamo](/docs/providers/dynamo): the provider for [NVIDIA Dynamo](https://docs.nvidia.com/dynamo/latest).
