---
title: Model
order: 25
---

# Model

## Overview

A model represents one or more instances of the same LLM weights and configuration: engine, arguments, environment and provider. An example is a `Qwen-3.8-27B` model with several replicas. The core `Model` resource describes what to serve. It does not describe how to serve it. The provider and the runtime decide that.

## Model Resource

A model is described by the `Model` resource in the `core.thalamus.cloud/v1alpha1` API group. The `Model` resource is namespaced. Its spec defines:

- `providerRef`: the `Provider` that runs this model.
- `weights`: the location of the model weights, for example a Hugging Face repository.
- `engine`: the inference engine image and its arguments.
- `replicas`: the number of instances to run.

## Model Lifecycle

The status of a `Model` reports its phase and the `InferencePool` that serves it. The provider fills the status. The core uses it to route requests. A model can be:

- `Pending`: the provider has not finished setting the model up.
- `Running`: the model is served and can process requests.
- `Inactive`: the model is stopped and cannot process requests.
- `Failed`: the model could not be set up.

See [Engine](/docs/thalamus/concepts/engine) for the software that executes a model. See the [Core API Reference](/docs/thalamus/reference/core-api) for the full resource.
