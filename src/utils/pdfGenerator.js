import html2pdf from 'html2pdf.js';

export const generateDashboardPDF = async (dashboardElement) => {
  try {
    // Clone the dashboard element to avoid modifying the original
    const clonedElement = dashboardElement.cloneNode(true);
    
    // Remove interactive elements that shouldn't be in PDF
    const elementsToRemove = clonedElement.querySelectorAll('button, input, select, textarea, .print-hide');
    elementsToRemove.forEach(element => {
      if (element.parentNode) {
        element.parentNode.removeChild(element);
      }
    });

    // Show print elements
    const printElements = clonedElement.querySelectorAll('.print-show');
    printElements.forEach(element => {
      element.classList.remove('hidden');
    });

    // Configure PDF options
    const pdfOptions = {
      margin: [10, 10, 10, 10],
      filename: `NPHA_COVID19_SITREP_${new Date().toISOString().split('T')[0]}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2,
        useCORS: true,
        allowTaint: true,
        letterRendering: true
      },
      jsPDF: { 
        unit: 'mm', 
        format: 'a4', 
        orientation: 'portrait' 
      },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    // Generate PDF
    const pdf = await html2pdf().set(pdfOptions).from(clonedElement).save();
    
    return pdf;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw error;
  }
};

export const generatePDFBlob = async (dashboardElement) => {
  try {
    // Clone the dashboard element to avoid modifying the original
    const clonedElement = dashboardElement.cloneNode(true);
    
    // Remove interactive elements that shouldn't be in PDF
    const elementsToRemove = clonedElement.querySelectorAll('button, input, select, textarea, .print-hide');
    elementsToRemove.forEach(element => {
      if (element.parentNode) {
        element.parentNode.removeChild(element);
      }
    });

    // Show print elements
    const printElements = clonedElement.querySelectorAll('.print-show');
    printElements.forEach(element => {
      element.classList.remove('hidden');
    });

    // Configure PDF options
    const pdfOptions = {
      margin: [10, 10, 10, 10],
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2,
        useCORS: true,
        allowTaint: true,
        letterRendering: true
      },
      jsPDF: { 
        unit: 'mm', 
        format: 'a4', 
        orientation: 'portrait' 
      },
      pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
    };

    // Generate PDF blob
    const pdfBlob = await html2pdf().set(pdfOptions).from(clonedElement).outputPdf('blob');
    
    return pdfBlob;
  } catch (error) {
    console.error('Error generating PDF blob:', error);
    throw error;
  }
};
