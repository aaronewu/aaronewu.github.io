import React from 'react'

export default function NanoSamDiagram() {
  return (
    <figure className="paper-figure">
      <div className="diagram-frame">
        <div className="diagram-header">
          <p className="diagram-title">Containerized Edge Perception Pipeline</p>
          <span className="diagram-spec">
            Jetson Orin (sm_87 · JetPack 6) · aaron2002wu/nanosam_oak:v3
          </span>
        </div>

        <div className="diagram-flow">
          <div className="diagram-node">
            <div className="diagram-node-title">Luxonis OAK-D Stereo RGB-D</div>
            <div className="diagram-node-meta">ros-humble-depthai-ros · cv_bridge</div>
          </div>

          <div className="diagram-edge">
            <span className="diagram-arrow" aria-hidden="true">↓</span>
            <span>RGB + aligned depth frames</span>
          </div>

          <div className="diagram-node">
            <div className="diagram-node-title">Object Prompting &amp; Detection</div>
            <div className="diagram-node-meta">Ultralytics YOLO · OpenCV 4.10 (CUDA)</div>
          </div>

          <div className="diagram-edge">
            <span className="diagram-arrow" aria-hidden="true">↓</span>
            <span>bounding-box prompts</span>
          </div>

          <div className="diagram-node">
            <div className="diagram-node-title">NanoSAM Segmentation</div>
            <div className="diagram-node-meta">
              TensorRT · torch2trt · CUDA 12.6 · ONNX Runtime
            </div>
          </div>

          <div className="diagram-edge">
            <span className="diagram-arrow" aria-hidden="true">↓</span>
            <span>masks + ROS 2 / Foxglove telemetry</span>
          </div>

          <div className="diagram-node">
            <div className="diagram-node-title">Downstream Autonomy &amp; Visualization</div>
            <div className="diagram-node-meta">
              ROS 2 Humble · ros-humble-foxglove-bridge
            </div>
          </div>
        </div>
      </div>
      <figcaption>
        Self-contained arm64 edge perception container pairing Luxonis OAK-D stereo RGB-D
        streams with TensorRT-accelerated NanoSAM segmentation and Foxglove telemetry.
      </figcaption>
    </figure>
  )
}
