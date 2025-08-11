export default function Footer() {
  return (
    <div className="mt-6">
      <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
        {/* Header Section */}
        <div className="bg-blue-600 text-white px-6 py-4 text-center">
          <h3 className="font-semibold text-lg">For more information and notification</h3>
        </div>
        
        {/* Contact Information Section */}
        <div className="px-6 py-6 text-center space-y-2">
          <p className="text-gray-700">
            Website: <a href="http://www.npha.gov.sl" className="text-blue-600 hover:underline">www.npha.gov.sl</a>
          </p>
          <p className="text-gray-700">
            Follow us on Facebook: National Public Health Agency SL
          </p>
          <p className="text-gray-700 font-semibold">Foday</p>
          <p className="text-gray-700 font-semibold">ICT OFFICER</p>
          <p className="text-gray-700">
            Mobile: 23278473628
          </p>
          <p className="text-gray-700">
            Email: <a href="mailto:mansray0@gmail.com" className="text-blue-600 hover:underline">mansray0@gmail.com</a>
          </p>
        </div>
        
        {/* Copyright Section */}
        <div className="bg-gray-100 px-6 py-3 text-center border-t border-gray-200">
          <p className="text-gray-700 text-sm">
            Copyright © 2025. All right reserved.
          </p>
        </div>
      </div>
    </div>
  );
} 