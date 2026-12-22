---
title: Engine
order: 30
---

# Engine

## Overview

The inference engine, or engine for short, refers to software that executes a model. Examples are [vLLM](https://docs.vllm.ai), [TensorRT-LLM](https://github.com/NVIDIA/TensorRT-LLM), and [SGLang](https://docs.sglang.ai). The engine runs inside the [runtime](/docs/thalamus/concepts/runtime). It loads the model weights and serves inference requests.

## Engine in the Model

The core `Model` resource references an engine image. The engine section of the spec defines:

- `image`: the engine container image.
- `args`: arguments passed to the engine.
- `env`: environment variables for the engine container.

The engine is runtime-specific. Different runtimes may use different engines. See [Model](/docs/thalamus/concepts/model) for how engines fit into a model. See [Runtime](/docs/thalamus/concepts/runtime) for where engines run.
