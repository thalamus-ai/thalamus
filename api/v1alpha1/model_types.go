/*
Copyright 2026.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

package v1alpha1

import (
	metav1 "k8s.io/apimachinery/pkg/apis/meta/v1"
	"k8s.io/apimachinery/pkg/runtime"
)

/*
  replicas: 2
  weights: hf://qwen/qwen3.8-27B
  weightsPullSecretRef:
    name: my-secret
  engine:
    image: docker.io/vllm/vllm-openai:v0.27.0
    imagePullSecret:
    args:
    - --disable-uvicorn-access-log
    - --gpu-memory-utilization=0.95
    - --tensor-parallel-size=2
    - --default-chat-template-kwargs={"enable_thinking":true}
    - --reasoning-parser=qwen3
    - --speculative-config={"method":"mtp","num_speculative_tokens":2}
    - --enable-auto-tool-choice
    - --tool-call-parser=qwen3_coder
  providerRef:
    name: my-provider
*/

// ModelSpec defines the desired state of Model
type ModelSpec struct {
	Replicas             *int32                `json:"replicas,omitempty"`
	Weights              string                `json:"weights"`
	WeightsPullSecretRef *LocalObjectReference `json:"weightsPullSecretRef,omitempty"`
	Engine               Engine                `json:"engine"`
	// ProviderRef references the Provider that runs this Model.
	ProviderRef LocalObjectReference `json:"providerRef"`
}

type LocalObjectReference struct {
	Name string `json:"name"`
}

type Engine struct {
	Image              string                `json:"image"`
	ImagePullSecretRef *LocalObjectReference `json:"imagePullSecretRef,omitempty"`
	Args               []string              `json:"args,omitempty"`
	// Env is appended to the engine container environment.
	// Entries whose name matches a default variable override its value.
	// +listType=map
	// +listMapKey=name
	// +optional
	Env []EnvVar `json:"env,omitempty"`
}

// EnvVar represents an environment variable present in the engine container.
type EnvVar struct {
	// Name is the name of the environment variable.
	// May consist of any printable ASCII characters except '='.
	// +required
	Name string `json:"name"`

	// Value is the value of the environment variable. Variable references $(VAR_NAME) are expanded
	// using the previously defined environment variables in the container. If a variable cannot
	// be resolved, the reference in the input string will be unchanged. Double $$ are reduced
	// to a single $, which allows for escaping the $(VAR_NAME) syntax: i.e.
	// "$$(VAR_NAME)" will produce the string literal "$(VAR_NAME)".
	// Escaped references will never be expanded, regardless of whether the variable
	// exists or not.
	// Defaults to "".
	// +optional
	Value string `json:"value,omitempty"`
}

type ModelPhase string

const (
	ModelPhasePending  ModelPhase = "Pending"
	ModelPhaseRunning  ModelPhase = "Running"
	ModelPhaseInactive ModelPhase = "Inactive"
	ModelPhaseFailed   ModelPhase = "Failed"
)

// ModelStatus defines the observed state of Model.
type ModelStatus struct {
	// Phase denotes the phase the model is currently in.
	Phase ModelPhase `json:"phase,omitempty"`

	// ServiceRef references the service object that exposes
	// the model.
	ServiceRef *LocalObjectReference `json:"serviceRef,omitempty"`

	// Conditions represent the current state of the Model resource.
	// +listType=map
	// +listMapKey=type
	// +optional
	Conditions []metav1.Condition `json:"conditions,omitempty"`
}

// +kubebuilder:object:root=true
// +kubebuilder:subresource:status
// +kubebuilder:printcolumn:name="Provider",type="string",JSONPath=".spec.providerRef.name"
// +kubebuilder:printcolumn:name="Weights",type="string",JSONPath=".spec.weights"
// +kubebuilder:printcolumn:name="Engine",type="string",JSONPath=".spec.engine.image"
// +kubebuilder:printcolumn:name="Phase",type="string",JSONPath=".status.phase"
// +kubebuilder:printcolumn:name="Age",type="date",JSONPath=".metadata.creationTimestamp"

// Model is the Schema for the models API
type Model struct {
	metav1.TypeMeta `json:",inline"`

	// metadata is a standard object metadata
	// +optional
	metav1.ObjectMeta `json:"metadata,omitzero"`

	// spec defines the desired state of Model
	// +required
	Spec ModelSpec `json:"spec"`

	// status defines the observed state of Model
	// +optional
	Status ModelStatus `json:"status,omitzero"`
}

// +kubebuilder:object:root=true

// ModelList contains a list of Model
type ModelList struct {
	metav1.TypeMeta `json:",inline"`
	metav1.ListMeta `json:"metadata,omitzero"`
	Items           []Model `json:"items"`
}

func init() {
	SchemeBuilder.Register(func(s *runtime.Scheme) error {
		s.AddKnownTypes(SchemeGroupVersion, &Model{}, &ModelList{})
		return nil
	})
}
