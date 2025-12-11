import { Certificate } from '@/types'

export const mockCertificates: Certificate[] = [
  {
    id: '1',
    certificateId: 'ALFOX-2024-001-5847',
    holderName: 'Alice Johnson',
    email: 'alice.johnson@example.com',
    program: 'Advanced Machine Learning & AI Fundamentals',
    issuedDate: 'March 15, 2024',
    expiryDate: 'March 15, 2026',
    status: 'verified',
    description:
      'Successfully completed comprehensive training in machine learning, deep learning, neural networks, and AI applications. Demonstrated proficiency in Python, TensorFlow, and modern ML frameworks.',
    skills: ['Machine Learning', 'Python', 'TensorFlow', 'Deep Learning', 'Data Science'],
    duration: '12 weeks',
    score: 94,
  },
  {
    id: '2',
    certificateId: 'ALFOX-2024-002-3921',
    holderName: 'Bob Smith',
    email: 'bob.smith@example.com',
    program: 'Cloud Architecture & DevOps Engineering',
    issuedDate: 'February 20, 2024',
    expiryDate: 'February 20, 2026',
    status: 'verified',
    description:
      'Completed intensive course on cloud computing, containerization, and DevOps practices. Proficient in AWS, Docker, Kubernetes, and CI/CD pipelines.',
    skills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'DevOps'],
    duration: '10 weeks',
    score: 88,
  },
  {
    id: '3',
    certificateId: 'ALFOX-2024-003-7264',
    holderName: 'Carol Davis',
    email: 'carol.davis@example.com',
    program: 'Full-Stack Web Development Bootcamp',
    issuedDate: 'January 30, 2024',
    expiryDate: 'January 30, 2026',
    status: 'verified',
    description:
      'Mastered modern web development using React, Node.js, and MongoDB. Built multiple full-stack applications from conception to deployment.',
    skills: ['React', 'Node.js', 'MongoDB', 'TypeScript', 'Full-Stack Development'],
    duration: '16 weeks',
    score: 91,
  },
  {
    id: '4',
    certificateId: 'ALFOX-2024-004-8901',
    holderName: 'David Wilson',
    email: 'david.wilson@example.com',
    program: 'Cybersecurity Essentials & Ethical Hacking',
    issuedDate: 'December 10, 2023',
    expiryDate: 'December 10, 2025',
    status: 'verified',
    description:
      'Comprehensive training in network security, vulnerability assessment, penetration testing, and cybersecurity best practices.',
    skills: ['Network Security', 'Penetration Testing', 'Cryptography', 'Security Auditing', 'OWASP'],
    duration: '14 weeks',
    score: 92,
  },
  {
    id: '5',
    certificateId: 'ALFOX-2024-005-2847',
    holderName: 'Eva Martinez',
    email: 'eva.martinez@example.com',
    program: 'Data Engineering & Big Data Analytics',
    issuedDate: 'November 15, 2023',
    expiryDate: 'November 15, 2025',
    status: 'pending',
    description:
      'Advanced program covering data pipeline architecture, Apache Spark, distributed computing, and large-scale data processing.',
    skills: ['Spark', 'Hadoop', 'SQL', 'Data Pipelines', 'Big Data'],
    duration: '12 weeks',
    score: 87,
  },
]

export function searchCertificates(query: string): Certificate[] {
  const lowerQuery = query.toLowerCase()
  return mockCertificates.filter(
    (cert) =>
      cert.holderName.toLowerCase().includes(lowerQuery) ||
      cert.certificateId.toLowerCase().includes(lowerQuery) ||
      cert.program.toLowerCase().includes(lowerQuery) ||
      cert.email.toLowerCase().includes(lowerQuery)
  )
}
