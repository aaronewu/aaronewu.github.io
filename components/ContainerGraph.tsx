import React from 'react'

export default function ContainerGraph() {
  return (
    <figure className="paper-figure">
      <div className="diagram-frame">
        <div className="diagram-header">
          <p className="diagram-title">Containerized ROS 2 Runtime Topology</p>
          <span className="diagram-spec">Host: Jetson AGX Orin · DDS IPC</span>
        </div>

        <div className="diagram-flow">
          <div className="diagram-node">
            <div className="diagram-node-title">Sensors &amp; Drivers</div>
            <div className="diagram-node-meta">LiDAR · Stereo RGB-D · IMU</div>
          </div>

          <div className="diagram-edge">
            <span className="diagram-arrow" aria-hidden="true">↓</span>
            <span>/image_raw, /scan</span>
          </div>

          <div className="diagram-node">
            <div className="diagram-node-title">Perception &amp; Estimation</div>
            <div className="diagram-node-meta">Detection · Sensor Fusion</div>
          </div>

          <div className="diagram-edge">
            <span className="diagram-arrow" aria-hidden="true">↓</span>
            <span>/detected_objects, /odom</span>
          </div>

          <div className="diagram-node">
            <div className="diagram-node-title">Navigation (Nav2)</div>
            <div className="diagram-node-meta">Planning · Costmaps</div>
          </div>

          <div className="diagram-edge">
            <span className="diagram-arrow" aria-hidden="true">↓</span>
            <span>/cmd_vel</span>
          </div>

          <div className="diagram-node">
            <div className="diagram-node-title">Motion Control</div>
            <div className="diagram-node-meta">Actuation · Low-Level Interface</div>
          </div>
        </div>
      </div>
      <figcaption>
        Simplified containerized ROS 2 dataflow on Jetson edge compute; isolated service
        containers communicate over DDS.
      </figcaption>
    </figure>
  )
}
