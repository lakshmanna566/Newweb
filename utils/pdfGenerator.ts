import jsPDF from 'jspdf'
import { Certificate } from '@/types'

export async function generateCertificatePDF(certificate: Certificate) {
  const pdf = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  })

  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const margin = 20

  // Background
  pdf.setFillColor(0, 0, 0)
  pdf.rect(0, 0, pageWidth, pageHeight, 'F')

  // Border
  pdf.setDrawColor(255, 255, 255)
  pdf.setLineWidth(0.5)
  pdf.rect(margin / 2, margin / 2, pageWidth - margin, pageHeight - margin)
  pdf.rect(margin / 2 + 2, margin / 2 + 2, pageWidth - margin - 4, pageHeight - margin - 4)

  // Title
  pdf.setTextColor(255, 255, 255)
  pdf.setFontSize(32)
  pdf.setFont('helvetica', 'bold')
  pdf.text('CERTIFICATE OF COMPLETION', pageWidth / 2, 40, { align: 'center' })

  // ALFOX.AI text
  pdf.setFontSize(14)
  pdf.setFont('helvetica', 'bold')
  pdf.text('ALFOX.AI', pageWidth / 2, 50, { align: 'center' })

  // Divider
  pdf.setDrawColor(200, 200, 200)
  pdf.setLineWidth(0.3)
  pdf.line(margin + 5, 55, pageWidth - margin - 5, 55)

  // Content
  pdf.setFontSize(11)
  pdf.setFont('helvetica', 'normal')

  let yPosition = 70

  // This certifies that
  pdf.setFontSize(10)
  pdf.setTextColor(200, 200, 200)
  pdf.text('This is to certify that', margin + 10, yPosition)

  yPosition += 12

  // Holder Name
  pdf.setFontSize(18)
  pdf.setFont('helvetica', 'bold')
  pdf.setTextColor(255, 255, 255)
  pdf.text(certificate.holderName, pageWidth / 2, yPosition, { align: 'center' })

  yPosition += 16

  // Has successfully completed
  pdf.setFontSize(10)
  pdf.setFont('helvetica', 'normal')
  pdf.setTextColor(200, 200, 200)
  pdf.text('has successfully completed the course', margin + 10, yPosition)

  yPosition += 10

  // Program Name
  pdf.setFontSize(14)
  pdf.setFont('helvetica', 'bold')
  pdf.setTextColor(255, 255, 255)
  const programText = pdf.splitTextToSize(certificate.program, pageWidth - 2 * margin - 20)
  pdf.text(programText, pageWidth / 2, yPosition, { align: 'center' })

  yPosition += programText.length * 6 + 15

  // Certificate Information - Two columns
  pdf.setFontSize(9)
  pdf.setFont('helvetica', 'normal')
  pdf.setTextColor(200, 200, 200)

  const leftColX = margin + 15
  const rightColX = pageWidth / 2 + 10

  // Left column
  pdf.text('Certificate ID:', leftColX, yPosition)
  pdf.setFont('helvetica', 'bold')
  pdf.text(certificate.certificateId, leftColX, yPosition + 5)

  pdf.setFont('helvetica', 'normal')
  pdf.text('Issued Date:', leftColX, yPosition + 15)
  pdf.setFont('helvetica', 'bold')
  pdf.text(certificate.issuedDate, leftColX, yPosition + 20)

  pdf.setFont('helvetica', 'normal')
  pdf.text('Final Score:', leftColX, yPosition + 30)
  pdf.setFont('helvetica', 'bold')
  pdf.text(`${certificate.score}%`, leftColX, yPosition + 35)

  // Right column
  pdf.setFont('helvetica', 'normal')
  pdf.setTextColor(200, 200, 200)
  pdf.text('Duration:', rightColX, yPosition)
  pdf.setFont('helvetica', 'bold')
  pdf.text(certificate.duration, rightColX, yPosition + 5)

  pdf.setFont('helvetica', 'normal')
  pdf.setTextColor(200, 200, 200)
  pdf.text('Expiry Date:', rightColX, yPosition + 15)
  pdf.setFont('helvetica', 'bold')
  pdf.text(certificate.expiryDate, rightColX, yPosition + 20)

  pdf.setFont('helvetica', 'normal')
  pdf.setTextColor(200, 200, 200)
  pdf.text('Status:', rightColX, yPosition + 30)
  pdf.setFont('helvetica', 'bold')
  pdf.setTextColor(255, 255, 255)
  pdf.text(
    certificate.status === 'verified' ? '✓ Verified' : 'Pending',
    rightColX,
    yPosition + 35
  )

  // Footer with verification code
  pdf.setFontSize(8)
  pdf.setFont('helvetica', 'normal')
  pdf.setTextColor(150, 150, 150)
  pdf.text(
    `Verification Code: ${certificate.certificateId.slice(0, 12).toUpperCase()}`,
    pageWidth / 2,
    pageHeight - 10,
    { align: 'center' }
  )

  // Save the PDF
  pdf.save(`${certificate.holderName.replace(/\s+/g, '_')}_Certificate.pdf`)
}
