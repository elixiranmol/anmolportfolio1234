import * as THREE from "three";
import { WorkTimelinePoint } from "../types";

export const WORK_TIMELINE: WorkTimelinePoint[] = [
  {
    point: new THREE.Vector3(0, 0, 0),
    year: '2029',
    title: 'IIT Roorkee',
    subtitle: 'Bachelors of Architecture',
    position: 'right',
  },
  {
    point: new THREE.Vector3(-4, -4, -3),
    year: 'Dec 2025',
    title: '12 Minutes to CLAT',
    subtitle: 'Automation & AI Intern',
    position: 'left',
  },
  {
    point: new THREE.Vector3(-3, -1, -6),
    year: 'Feb 2026',
    title: 'Enactus, IIT Roorkee',
    subtitle: 'Product R&D / Operations',
    position: 'right',
  },
  {
    point: new THREE.Vector3(0, -1, -10),
    year: 'Nov 2025',
    title: 'Geek Gazette',
    subtitle: 'Finance and Multimedia',
    position: 'left',
  },
  {
    point: new THREE.Vector3(1, 1, -12),
    year: 'Jul 2025',
    title: 'Placement and Internship Cell',
    subtitle: 'Associate Coordinator',
    position: 'right',
  },
  {
    point: new THREE.Vector3(-2, 0, -15),
    year: 'Nov 2024',
    title: 'Chess Club, IIT Roorkee',
    subtitle: 'Core Member',
    position: 'left',
  }
]