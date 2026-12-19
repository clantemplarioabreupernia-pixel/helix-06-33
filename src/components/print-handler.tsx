'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';

// This component checks for a query parameter and triggers the print dialog.
export default function PrintHandler() {
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get('print') === 'true') {
      // A small delay helps ensure the page is fully rendered before printing.
      const timer = setTimeout(() => {
        try {
          window.print();
        } catch (error) {
          console.error('Error executing window.print in PrintHandler:', error);
        }
      }, 1000); 
      return () => clearTimeout(timer);
    }
  }, [searchParams]);

  return null; // This component does not render anything.
}
