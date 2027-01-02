export const fieldShowcase = [
  {
    slug: 'ucrt-ros2-deployment',
    title: 'UCRT: Multi-Domain Field Testbed & Outdoor Networking',
    period: 'Fall 2024 – Present',
    meta: 'Aerospace Systems Design Lab (ASDL) · ONR-Funded',
    summary:
      'Building containerized ROS 2 perception, mapping, and navigation packages across autonomous UAVs, USVs, and AUVs—paired with multi-vehicle Wi-Fi HaLow/directional field networking and declarative cross-OS Docker provisioning (ROS 2, ArduPilot SITL).',
    citations: [1, 2],
    image: '/images/ucrt_asv_uav.jpeg',
    imageAlt:
      'UCRT surface vehicle with 3D LiDAR and stereo cameras staged beside an autonomous quadcopter by the lake',
    links: [{ label: 'notes & field photos', href: '/projects/ucrt-ros2-deployment' }]
  },
  {
    slug: 'stinger-tug-education-platform',
    title: 'Stinger Tug: AE x355 Robotics Course & Outdoor Multi-Robot Mapping Testbed',
    period: 'Spring 2025 – Present',
    meta: 'AE x355 Course Coordinator & Research Mentor · Georgia Tech ASDL / MRG',
    summary:
      'Two-tier program around Stinger Tug—a low-cost, ROS 2–based educational ASV: coordinating AE x355 each semester for 8–10 teams (50+ students/semester) learning core robotics skills by building and bringing up the hardware (parts stock, lab time, SGA/SOFO purchasing automation, leadership handoff), while advising four undergraduates on a manuscript in progress developing graph-based map representations and factor-graph state estimation on that fleet as an outdoor multi-robot mapping stepping stone to UCRT.',
    citations: [3],
    image: '/images/stinger_outdoor_testbed.jpeg',
    imageAlt:
      'Outdoor test tank with Stinger Tug vehicles, buoys, wireless access point, portable power, and ROS 2 ground-station laptops',
    links: [{ label: 'notes & tank setup', href: '/projects/stinger-tug-education-platform' }]
  },
  {
    slug: 'mrg-leadership-advising',
    title: 'Marine Robotics Group: Revival & Independent Operations',
    period: 'Fall 2021 – Present',
    meta: 'Former President & Electrical Lead · Graduate Advisor',
    summary:
      'Joined freshman year on Microtransat when MRG was down to just a few people in 2021, and helped revive the organization—putting in place onboarding, electrical/ROS 2 standards, and procurement workflows across 50+ students/semester so a new generation of students now leads it and runs lake tests independently.',
    image: '/images/roboboat_testing.jpeg',
    imageAlt: 'Marine Robotics Group autonomous surface vehicle during lake testing',
    links: [
      { label: 'notes & build photos', href: '/projects/mrg-leadership-advising' },
      { label: 'gt-mrg.org', href: 'https://www.gt-mrg.org/', external: true }
    ]
  }
]

export const enablingTooling = [
  {
    slug: 'nanosam-oak-perception',
    area: 'Edge Perception',
    title: 'Containerized NanoSAM + OAK-D Stereo RGB-D Runtime (ROS 2)',
    period: '2026 – Present',
    summary:
      'Self-contained arm64 Jetson Orin Docker runtime (aaron2002wu/nanosam_oak:v3, JetPack 6 / CUDA 12.6 / TensorRT) pairing Luxonis OAK-D stereo RGB-D streams with Ultralytics detection, NanoSAM segmentation, and Foxglove telemetry.',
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
    slug: 'agentic-robotics-pipeline',
    area: 'Multi-Agent Dev Pipeline',
    title: 'Agentic Robotics Development Toolkit for Containerized ROS 2 Stacks',
    period: '2025 – Present',
    summary:
      'Standalone OpenHands SDK CLI orchestrating sequential Planner, Developer, Tester, and Reviewer agents inside isolated Docker ROS 2 containers across local workstations and remote SSH sim hosts, with checkout locking and human review gates.',
    links: [{ label: 'notes', href: '/projects/agentic-robotics-pipeline' }]
  }
]

export const publications = [
  {
    num: 1,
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
    num: 2,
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
    num: 3,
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
    num: 4,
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
    num: 5,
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

export const backgroundSummary = [
  {
    period: '2024 – Present',
    head: 'Ph.D. in Robotics',
    org: 'Georgia Institute of Technology · M.S. Robotics (2026), B.S. EE (2024, 3 yrs) · GPA 4.00',
    note: 'Graduate Research Assistant in ASDL (Dr. Dimitri Mavris); semester abroad at Georgia Tech–CNRS IRL 2958 (Metz, France) on THz imaging.'
  },
  {
    period: 'Spring 2025 – Present',
    head: 'Teaching & Course Operations',
    org: 'Georgia Institute of Technology',
    note: 'Graduate TA for Machine Learning (Summer 2026 – Present) and Lead Course Coordinator for AE x355 Marine Robotics Design (Spring 2025 – Present).',
    link: '/projects/stinger-tug-education-platform'
  },
  {
    period: '2024',
    head: 'RF Engineering Intern',
    org: 'SpaceX (Starshield) · Seattle, WA',
    note: 'Automated satellite phased-array calibration workflows in Python, reducing test time from 3 hours to 30 seconds under launch deadlines.',
    link: '/projects/spacex-array-calibration'
  },
  {
    period: 'Summer 2023',
    head: 'ONR MPL REU Intern',
    org: 'UC San Diego Scripps Institution of Oceanography · Dr. Florian Meyer',
    note: 'Integrated side-scan sonar navigation on an ASV and ran ocean field trials producing datasets for localization validation.',
    link: '/projects/scripps-sonar-navigation'
  },
  {
    period: '2022 – 2023',
    head: 'Undergraduate RF & Robotics Research',
    org: 'Georgia Tech Propagation Group & mmWave Antennas Lab',
    note: 'Underwater RF channel modeling & MATLAB pulse synthesis (PURA, IEEE DTPI Best Poster) and 6–110 GHz FANUC robotic-arm antenna scan trajectories & mounts.',
    citations: [4, 5],
    link: '/projects/mmwave-radiation-measurement'
  }
]

export const projectGroups = [
  {
    heading: 'Field Systems & Graduate Research (ASDL)',
    items: [
      {
        slug: 'ucrt-ros2-deployment',
        period: '2024 – Present',
        title: 'Distributed ROS 2 + Docker Architecture for Multi-Domain Testbeds',
        summary:
          'Containerized ROS 2 perception, mapping, and navigation packages across UAVs, USVs, and AUVs with multi-vehicle Wi-Fi HaLow networking and declarative cross-OS Docker provisioning (ROS 2, ArduPilot SITL).',
        links: [
          { label: 'notes', href: '/projects/ucrt-ros2-deployment' },
          { label: 'ieee 1', href: 'https://ieeexplore.ieee.org/document/11245088', external: true },
          { label: 'ieee 2', href: 'https://ieeexplore.ieee.org/document/11244946', external: true }
        ]
      },
      {
        slug: 'stinger-tug-education-platform',
        period: 'Spring 2025 – Present',
        title: 'Stinger Tug: AE x355 Course & Outdoor Multi-Robot Mapping Testbed',
        summary:
          'Recurring AE x355 hands-on marine robotics course (8–10 teams of 6–7 students, stock/lab ops, SGA/SOFO finance automation, handoff) plus guiding 4 undergraduates toward a paper on a low-cost outdoor multi-robot mapping testbed stepping stone to UCRT.',
        links: [
          { label: 'notes', href: '/projects/stinger-tug-education-platform' },
          { label: 'ieee', href: 'https://ieeexplore.ieee.org/document/11245086', external: true }
        ]
      },
      {
        slug: 'nanosam-oak-perception',
        period: '2026 – Present',
        title: 'Containerized NanoSAM + OAK-D Stereo RGB-D Runtime (ROS 2)',
        summary:
          'Enabling edge-perception stack on Jetson Orin (arm64) combining OAK-D stereo RGB-D, Ultralytics YOLO, TensorRT NanoSAM, and ROS 2 Humble / Foxglove.',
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
        slug: 'agentic-robotics-pipeline',
        period: '2025 – Present',
        title: 'Agentic Robotics Development Pipeline for Containerized Autonomy Stacks',
        summary:
          'Enabling multi-agent coding orchestration (Planner, Developer, Tester, Reviewer) built on the OpenHands SDK for containerized Docker ROS 2 workspaces across local and remote SSH sim hosts.',
        links: [{ label: 'notes', href: '/projects/agentic-robotics-pipeline' }]
      }
    ]
  },
  {
    heading: 'Industry & Earlier Research',
    items: [
      {
        slug: 'spacex-array-calibration',
        period: '2024',
        title: 'SpaceX Starshield Phased-Array Calibration Automation',
        summary:
          'Python calibration automation cutting phased-array test runtime from 3 hours to 30 seconds for production workflows.',
        links: [{ label: 'notes', href: '/projects/spacex-array-calibration' }]
      },
      {
        slug: 'scripps-sonar-navigation',
        period: 'Summer 2023',
        title: 'ASV Side-Scan Sonar Navigation Integration (ONR REU)',
        summary:
          'Side-scan sonar integration and ocean field-dataset collection at UC San Diego Scripps Institution of Oceanography (ONR MPL REU).',
        links: [{ label: 'notes', href: '/projects/scripps-sonar-navigation' }]
      },
      {
        slug: 'underwater-rf-modulation',
        period: '2023',
        title: 'Perfect-Pulse Underwater RF Modulation Study',
        summary:
          'HFSS underwater transfer-function modeling and MATLAB pulse-synthesis power efficiency study (PURA, IEEE DTPI Best Poster, 1st-author IEEE ORSS 2023).',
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
          'Planar, cylindrical, and spherical MATLAB scan trajectories on a 6-DOF FANUC arm and custom antenna fixtures for near-to-far-field measurement.',
        links: [
          { label: 'notes', href: '/projects/mmwave-radiation-measurement' },
          { label: 'ieee', href: 'https://ieeexplore.ieee.org/document/10161734', external: true }
        ]
      }
    ]
  },
  {
    heading: 'Marine Robotics Group Organization & Platforms',
    items: [
      {
        slug: 'mrg-leadership-advising',
        period: '2021 – Present',
        title: 'Marine Robotics Group Revival & Advising',
        summary:
          'Joined freshman year on Microtransat when MRG was down to a few people in 2021, helping revive onboarding, hardware standards, and SGA/SOFO finance automation so a new generation of students now leads MRG and runs lake tests independently.',
        links: [
          { label: 'notes', href: '/projects/mrg-leadership-advising' },
          { label: 'gt-mrg.org', href: 'https://www.gt-mrg.org/', external: true }
        ]
      },
      {
        slug: 'roboboat-platform',
        period: '2023 – Present',
        title: 'RoboBoat Platform',
        summary:
          'Power, networking, and systems integration for on-water autonomy testing and team bring-up.',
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
