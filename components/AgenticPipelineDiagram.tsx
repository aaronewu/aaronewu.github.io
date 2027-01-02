import React from 'react'

export default function AgenticPipelineDiagram() {
  return (
    <figure className="paper-figure">
      <div className="diagram-frame">
        <div className="diagram-header">
          <p className="diagram-title">Agentic Robotics Development Pipeline</p>
          <span className="diagram-spec">
            OpenHands SDK · Isolated Docker ROS 2 Containers · Remote SSH
          </span>
        </div>

        <div className="diagram-flow">
          <div className="diagram-node">
            <div className="diagram-node-title">1. Planner Agent</div>
            <div className="diagram-node-meta">
              Workspace inspection · task decomposition · target specs
            </div>
          </div>

          <div className="diagram-edge">
            <span className="diagram-arrow" aria-hidden="true">↓</span>
            <span>structured plan report</span>
          </div>

          <div className="diagram-node">
            <div className="diagram-node-title">2. Developer Agent</div>
            <div className="diagram-node-meta">
              Code edits inside containerized ROS 2 checkout
            </div>
          </div>

          <div className="diagram-edge">
            <span className="diagram-arrow" aria-hidden="true">↓</span>
            <span>implementation diff &amp; handoff</span>
          </div>

          <div className="diagram-node">
            <div className="diagram-node-title">3. Tester Agent</div>
            <div className="diagram-node-meta">
              Automated container builds · ROS 2 / pytest validation
            </div>
          </div>

          <div className="diagram-edge">
            <span className="diagram-arrow" aria-hidden="true">↓</span>
            <span>test evidence &amp; failure checks</span>
          </div>

          <div className="diagram-node">
            <div className="diagram-node-title">4. Reviewer Agent → Human Gate</div>
            <div className="diagram-node-meta">
              Diff audit · awaiting_review state (no blind auto-commits)
            </div>
          </div>
        </div>
      </div>
      <figcaption>
        Sequential multi-agent development workflow running inside existing Docker
        robotics development containers across local and remote SSH sim hosts.
      </figcaption>
    </figure>
  )
}
