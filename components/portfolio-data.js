export const selectedWork = [
  {
    slug: 'nanosam-oak-perception',
    title: 'Real-Time Edge Object Segmentation with NanoSAM & OAK-D (ROS 2)',
    meta: 'Edge Perception · Jetson Orin (arm64 / JetPack 6) · 2026 – Present',
    summary:
      'Built a self-contained arm64 Docker perception runtime (aaron2002wu/nanosam_oak:v3) integrating Luxonis OAK-D stereo RGB-D streams, Ultralytics detection, TensorRT-accelerated NanoSAM segmentation (CUDA 12.6 / torch2trt), and ROS 2 Humble with Foxglove telemetry.',
    diagram: 'nanosam-oak',
    links: [
      { label: 'notes', href: '/projects/nanosam-oak-perception' },
      {
        label: 'docker hub',
        href: 'https://hub.docker.com/repository/docker/aaron2002wu/nanosam_oak/tags/v3/sha256-8da958dd7b774cdf7bc52bfb557e922d13930496586331342955e75db0afb138',
        external: true
      }
    ]
  },
  {
    slug: 'ucrt-ros2-deployment',
    title: 'Distributed ROS 2 + Docker Architecture for Multi-Domain Testbeds',
    meta: 'Aerospace Systems Design Lab (ASDL) · Graduate Researcher · 2024 – Present',
    summary:
      'Designed containerized ROS 2 navigation, perception, and sensor-fusion pipelines for the ONR-funded Unmanned Collaborative Research Testbed (UCRT), alongside a Gazebo simulator (100k+ trajectories) and real-time embedded HITL validation for localization and state estimation.',
    diagram: 'ros2-stack',
    links: [
      { label: 'notes', href: '/projects/ucrt-ros2-deployment' },
      { label: 'ieee 1', href: 'https://ieeexplore.ieee.org/document/11245088', external: true },
      { label: 'ieee 2', href: 'https://ieeexplore.ieee.org/document/11244946', external: true }
    ]
  },
  {
    slug: 'scripps-sonar-navigation',
    title: 'ASV Side-Scan Sonar Navigation & Localization Datasets',
    meta: 'UC San Diego Scripps Institution of Oceanography (MPL REU) · Summer 2023',
    summary:
      'Integrated side-scan sonar sensing into an autonomous surface vehicle stack with Dr. Florian Meyer’s group, executing ocean field deployments and curating field datasets for localization algorithm validation.',
    image: '/images/boat.jpeg',
    imageAlt: 'Autonomous surface vehicle platform during Scripps ocean field testing',
    links: [{ label: 'notes', href: '/projects/scripps-sonar-navigation' }]
  },
  {
    slug: 'stinger-tug-education-platform',
    title: 'Stinger Tug: Fleet-Scale Robotics Course & Outdoor Testbed',
    meta: 'Georgia Tech ASDL / Marine Robotics Group · 2024 – Present',
    summary:
      'Founded and ran AE x355 for 8–10 student teams (6–7 students each), managing hardware stock, lab scheduling, procurement automation (SGA & Student Office of Finance workflows), and onboarding. Currently extending Stinger Tug into a compact outdoor field testbed modeled on the UCRT architecture.',
    image: '/images/stingerTug.jpeg',
    imageAlt: 'Stinger Tug autonomous surface vehicle operating on the water',
    links: [
      { label: 'notes', href: '/projects/stinger-tug-education-platform' },
      { label: 'ieee', href: 'https://ieeexplore.ieee.org/document/11245086', external: true }
    ]
  },
  {
    slug: 'mmwave-radiation-measurement',
    title: '6–110 GHz Robotic Radiation Pattern Measurement Infrastructure',
    meta: 'Georgia Tech mmWave Antennas & Arrays Lab · 2022 – 2023',
    summary:
      'Designed and fabricated precision antenna fixtures for a robotic arm near-to-far-field measurement system operating from 6 to 110 GHz; mounts remain in active lab use as core measurement infrastructure.',
    image: '/images/measurement_system.jpeg',
    imageAlt: '6 to 110 GHz robotic antenna radiation measurement system',
    links: [
      { label: 'notes', href: '/projects/mmwave-radiation-measurement' },
      { label: 'ieee', href: 'https://ieeexplore.ieee.org/document/10161734', external: true }
    ]
  },
  {
    slug: 'underwater-rf-modulation',
    title: 'Perfect-Pulse Underwater RF Modulation Study',
    meta: 'Georgia Tech Propagation Group · 2023 · PURA & IEEE DTPI Best Poster',
    summary:
      'Modeled submerged antenna transfer functions in HFSS to propose a power-efficient pulse-shaping modulation strategy for underwater RF wireless links.',
    image: '/images/dtpi.jpeg',
    imageAlt: 'Poster presentation at IEEE DTPI 2023',
    links: [
      { label: 'notes', href: '/projects/underwater-rf-modulation' },
      { label: 'ieee', href: 'https://ieeexplore.ieee.org/document/10161793', external: true }
    ]
  }
]

export const publications = [
  {
    authorsBefore: 'J. L. Ortiz Solano, ',
    me: 'A. E. Wu',
    authorsAfter: ', et al.',
    title: 'A Systems Engineering Approach Enabling Multi-Domain Robotic Field Testing',
    venue: 'IEEE OCEANS, 2025',
    links: [
      { label: 'ieee', href: 'https://ieeexplore.ieee.org/document/11245088', external: true },
      { label: 'notes', href: '/projects/ucrt-ros2-deployment' }
    ]
  },
  {
    authorsBefore: 'T. Devlin, ',
    me: 'A. E. Wu',
    authorsAfter: ', et al.',
    title: 'Implementation of a Reconfigurable Unmanned Surface Vehicle Testbed for Multi-Agent Field Robotics',
    venue: 'IEEE OCEANS, 2025',
    links: [
      { label: 'ieee', href: 'https://ieeexplore.ieee.org/document/11244946', external: true },
      { label: 'notes', href: '/projects/ucrt-ros2-deployment' }
    ]
  },
  {
    authorsBefore: 'A. Chan, ',
    me: 'A. E. Wu',
    authorsAfter: ', et al.',
    title: 'Stinger Tug: Educational Robots in the Maritime Domain',
    venue: 'IEEE OCEANS, 2025',
    links: [
      { label: 'ieee', href: 'https://ieeexplore.ieee.org/document/11245086', external: true },
      { label: 'notes', href: '/projects/stinger-tug-education-platform' }
    ]
  },
  {
    authorsBefore: '',
    me: 'A. E. Wu',
    authorsAfter: ', et al.',
    title: 'Perfect Pulses to Improve Acoustic and RF Underwater Wireless Communication',
    venue: 'IEEE ORSS, 2023 (Best Poster, IEEE DTPI 2023)',
    links: [
      { label: 'ieee', href: 'https://ieeexplore.ieee.org/document/10161793', external: true },
      { label: 'notes', href: '/projects/underwater-rf-modulation' }
    ]
  },
  {
    authorsBefore: 'M. Meng, ',
    me: 'A. E. Wu',
    authorsAfter: ', et al.',
    title: 'Robotic Radiation Pattern Measurement System for 6–110 GHz',
    venue: 'IEEE ORSS, 2023',
    links: [
      { label: 'ieee', href: 'https://ieeexplore.ieee.org/document/10161734', external: true },
      { label: 'notes', href: '/projects/mmwave-radiation-measurement' }
    ]
  }
]

export const experienceEntries = [
  {
    period: '2024 – Present',
    role: 'Graduate Researcher',
    org: 'Aerospace Systems Design Lab (ASDL), Georgia Tech',
    detail:
      'ONR-funded UCRT multi-domain robotics testbed (Dr. Dimitri Mavris): Gazebo simulator (100k+ trajectories) for 3-DOF residual dynamics, containerized ROS 2 navigation/sensor fusion across air/ground/marine platforms, embedded HITL state-estimation validation, founding instructor of AE x355 (8–10 teams of 6–7 students), and building a compact UCRT-inspired outdoor Stinger Tug testbed.',
    link: '/projects/ucrt-ros2-deployment'
  },
  {
    period: '2024',
    role: 'RF Engineering Intern',
    org: 'SpaceX · Seattle, WA',
    detail:
      'Built Python calibration automation for next-generation satellite phased-array measurement systems, cutting test time from 3 hours to 30 seconds under launch production deadlines.',
    link: '/projects/spacex-array-calibration'
  },
  {
    period: 'Summer 2023',
    role: 'Undergraduate Research Intern',
    org: 'UC San Diego Scripps Institution of Oceanography (MPL REU)',
    detail:
      'Integrated side-scan sonar navigation on an autonomous surface vehicle (Dr. Florian Meyer) and collected ocean field datasets for localization validation.',
    link: '/projects/scripps-sonar-navigation'
  },
  {
    period: '2022 – 2023',
    role: 'Undergraduate Researcher',
    org: 'Georgia Tech Propagation Group & mmWave Antennas Lab',
    detail:
      'Modeled underwater RF transfer functions in HFSS (Dr. Gregory Durgin; PURA award, IEEE DTPI Best Poster) and engineered 6–110 GHz robotic radiation measurement fixtures (Dr. Nima Ghalichechian).',
    link: '/projects/underwater-rf-modulation'
  },
  {
    period: '2021 – Present',
    role: 'President, Electrical & Systems Lead',
    org: 'Georgia Tech Marine Robotics Group (MRG)',
    detail:
      'Scaled technical onboarding, power/compute integration, and field-test readiness across Stinger Tug, RoboBoat, RoboSub, and RobotX student platforms.',
    link: '/projects/mrg-leadership-advising'
  }
]

export const educationEntries = [
  {
    period: '2024 – Present',
    degree: 'Ph.D. in Robotics',
    institution: 'Georgia Institute of Technology · GPA 4.00',
    detail:
      'Focus: autonomous systems, state estimation, deep reinforcement learning, and sim-to-real transfer. Relevant coursework: Deep Reinforcement Learning, Computer Vision, Networked Control, Advanced Mobile Robotics.'
  },
  {
    period: '2021 – 2024',
    degree: 'B.S. in Electrical Engineering',
    institution: 'Georgia Institute of Technology · GPA 4.00 (completed in 3 years)',
    detail:
      'Semester at Georgia Tech–CNRS IRL 2958 (Metz, France) on terahertz (THz) imaging with Dr. David Citrin. Honors: PURA Salary Award, Eta Kappa Nu Outstanding Senior Scholar, ECE Senior Scholar, Faculty Honors.'
  }
]

export const projectGroups = [
  {
    heading: 'Graduate Research & Systems (ASDL)',
    items: [
      {
        slug: 'nanosam-oak-perception',
        period: '2026 – Present',
        title: 'Real-Time Edge Object Segmentation with NanoSAM & OAK-D (ROS 2)',
        summary:
          'Containerized Jetson Orin (arm64) perception stack combining OAK-D stereo RGB-D, Ultralytics YOLO, TensorRT NanoSAM, and ROS 2 Humble / Foxglove.',
        links: [
          { label: 'notes', href: '/projects/nanosam-oak-perception' },
          {
            label: 'docker hub',
            href: 'https://hub.docker.com/repository/docker/aaron2002wu/nanosam_oak/tags/v3/sha256-8da958dd7b774cdf7bc52bfb557e922d13930496586331342955e75db0afb138',
            external: true
          }
        ]
      },
      {
        slug: 'ucrt-ros2-deployment',
        period: '2024 – Present',
        title: 'Distributed ROS 2 + Docker Architecture for Multi-Domain Testbeds',
        summary:
          'Containerized navigation, sensor fusion, Gazebo trajectory generation, and HITL validation across heterogeneous platforms.',
        links: [
          { label: 'notes', href: '/projects/ucrt-ros2-deployment' },
          { label: 'ieee 1', href: 'https://ieeexplore.ieee.org/document/11245088', external: true },
          { label: 'ieee 2', href: 'https://ieeexplore.ieee.org/document/11244946', external: true }
        ]
      },
      {
        slug: 'stinger-tug-education-platform',
        period: '2024 – Present',
        title: 'Stinger Tug: Fleet-Scale Robotics Course & Outdoor Testbed',
        summary:
          'Founded and operated AE x355 across 8–10 teams of 6–7 students (hardware stock, lab scheduling, SGA/SOFO finance request automation, onboarding) and extending the platform into a compact UCRT-style outdoor autonomy testbed.',
        links: [
          { label: 'notes', href: '/projects/stinger-tug-education-platform' },
          { label: 'ieee', href: 'https://ieeexplore.ieee.org/document/11245086', external: true }
        ]
      }
    ]
  },
  {
    heading: 'Industry & Undergraduate Research',
    items: [
      {
        slug: 'spacex-array-calibration',
        period: '2024',
        title: 'SpaceX Phased-Array Calibration Automation',
        summary:
          'Python calibration automation cutting phased-array test runtime from 3 hours to 30 seconds for production workflows.',
        links: [{ label: 'notes', href: '/projects/spacex-array-calibration' }]
      },
      {
        slug: 'scripps-sonar-navigation',
        period: 'Summer 2023',
        title: 'ASV Side-Scan Sonar Navigation Integration',
        summary:
          'Side-scan sonar integration and ocean field-dataset collection at UC San Diego Scripps MPL REU.',
        links: [{ label: 'notes', href: '/projects/scripps-sonar-navigation' }]
      },
      {
        slug: 'underwater-rf-modulation',
        period: '2023',
        title: 'Perfect-Pulse Underwater RF Modulation Study',
        summary:
          'HFSS underwater transfer-function analysis and power-efficient modulation design (PURA, IEEE DTPI Best Poster).',
        links: [
          { label: 'notes', href: '/projects/underwater-rf-modulation' },
          { label: 'ieee', href: 'https://ieeexplore.ieee.org/document/10161793', external: true }
        ]
      },
      {
        slug: 'mmwave-radiation-measurement',
        period: '2022 – 2023',
        title: '6–110 GHz Robotic Radiation Measurement Infrastructure',
        summary:
          'Custom mechanical mounts and fixture validation for near-to-far-field robotic antenna measurement.',
        links: [
          { label: 'notes', href: '/projects/mmwave-radiation-measurement' },
          { label: 'ieee', href: 'https://ieeexplore.ieee.org/document/10161734', external: true }
        ]
      }
    ]
  },
  {
    heading: 'Marine Robotics Group Platforms',
    items: [
      {
        slug: 'mrg-leadership-advising',
        period: '2021 – Present',
        title: 'Marine Robotics Group Leadership & Advising',
        summary:
          'Technical advising, custom PCB/electrical architecture, and readiness reviews across student marine robotics teams.',
        links: [{ label: 'notes', href: '/projects/mrg-leadership-advising' }]
      },
      {
        slug: 'roboboat-platform',
        period: '2023 – Present',
        title: 'RoboBoat Platform',
        summary:
          'Power, networking, and systems integration for on-water autonomy testing and competition readiness.',
        links: [{ label: 'notes', href: '/projects/roboboat-platform' }]
      },
      {
        slug: 'robosub-platform',
        period: '2023 – Present',
        title: 'RoboSub Platform',
        summary:
          'Power distribution, networking, and pool-testing validation workflows for underwater autonomy.',
        links: [{ label: 'notes', href: '/projects/robosub-platform' }]
      },
      {
        slug: 'robotx-platform',
        period: '2023 – Present',
        title: 'RobotX Platform',
        summary:
          'Electrical and networking integration supporting multi-mission autonomy on a full-scale WAM-V surface vehicle.',
        links: [{ label: 'notes', href: '/projects/robotx-platform' }]
      }
    ]
  }
]
