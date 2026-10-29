import type { Card } from './types'
import RBCLogo from '../assets/logos/rbc.svg'
import KevaresImg from '../assets/logos/kevares.avif'
import ChromaticLogo from '../assets/logos/chromaticdata_logo.jpeg'
import OnionImg from '../assets/logos/onion.png'

/**
 * Work experience content, as Card objects — the same shape as projects.

/** Newest role first. Array order is the order shown in the timeline. */
export const experience: Card[] = [
  {
    id: 'rbc',
    title: 'RBC',
    image: {
      src: RBCLogo,
      alt: 'RBC Logo',
    },
    subtitle: 'Software Engineer Intern',
    description:
      'Developed and maintained production SRE tooling and automation workflows for 800+ enterprise apps at the bank.',
    date: '09/2025 - 04/2026',
  },
  {
    id: 'digital-onion',
    title: 'Digital Onion',
    image: {
      src: OnionImg,
      alt: 'Digital Onion Image',
    },
    subtitle: 'Founder, Software Engineer',
    description:
      'Scaled a 7 figure e-commerce business through development of software to automate acquisition and distribution and data-driven market analysis.',
    date: 'June 2020 - Present',
  },
  {
    id: 'chromatic-data',
    title: 'Chromatic Data',
    image: {
      src: ChromaticLogo,
      alt: 'Chromatic Data Logo',
    },
    subtitle: 'Software Engineer Intern',
    description:
      'Powered security and scalability of cloud platform for analysts to reliably generate and manage synthetic data.',
    date: '02/2025 - 04/2025',
  },
  {
    id: 'kevares',
    title: 'Kevares',
    image: {
      src: KevaresImg,
      alt: 'Kevares Sidewalk Robot',
    },
    subtitle: 'Machine Learning Engineer Intern',
    description:
      'Trained and improved object detection model for autonomous sidewalk inspection robots used by Ontario municipalities.',
    date: '05/2023 - 08/2023',
  },
]
