"use client"

import { Button } from "@/components/ui/button"
import { Download } from "lucide-react"

interface DownloadButtonProps {
  printRef: React.RefObject<HTMLDivElement | null>
}

export default function DownloadButton({ printRef }: DownloadButtonProps) {
  const handleDownload = async () => {
    try {
      // Dynamically import html2pdf only on the client side
      const html2pdf = (await import("html2pdf.js")).default
      
      const element = printRef.current
      if (!element) {
        console.error("No element found for PDF generation")
        return
      }

      const opt = {
        margin: 0.5,
        filename: 'booking-confirmation.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
      }

      html2pdf().set(opt).from(element).save()
    } catch (error) {
      console.error("Error generating PDF:", error)
      alert("Failed to generate PDF. Please try again.")
    }
  }

  return (
    <Button onClick={handleDownload} className="w-full sm:w-auto">
      <Download className="mr-2 h-4 w-4" />
      Download PDF
    </Button>
  )
}