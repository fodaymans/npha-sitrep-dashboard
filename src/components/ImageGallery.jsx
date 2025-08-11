export default function ImageGallery() {
  const galleryItems = [
    {
      image: "/placeholder-1.jpg",
      caption: "Executive Director NPHA receives ECOWAS Regional Director for Surveillance & Disease Control"
    },
    {
      image: "/placeholder-2.jpg", 
      caption: "Executive Director NPHA receives ECOWAS Regional Director for Surveillance & Disease Control"
    },
    {
      image: "/placeholder-3.jpg",
      caption: "ECOWAS Regional Director for Surveillance & Disease Control interfaces with WHO & RCCE Pillar"
    },
    {
      image: "/placeholder-4.jpg",
      caption: "ECOWAS Regional Director for Surveillance & Disease Control interfaces with WHO & RCCE Pillar"
    },
    {
      image: "/placeholder-5.jpg",
      caption: "ECOWAS Regional Director for Surveillance & Disease Control visits Jui Testing Labs 10th June 2025"
    },
    {
      image: "/placeholder-6.jpg",
      caption: "ECOWAS Regional Director for Surveillance & Disease Control visits Jui Testing Labs 10th June 2025"
    }
  ];

  return (
    <div className="mt-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Activity Gallery</h2>
      <div className="grid grid-cols-3 gap-4">
        {galleryItems.map((item, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
            <div className="h-48 bg-gray-200 flex items-center justify-center">
              <div className="text-gray-500 text-center">
                <svg className="w-12 h-12 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                </svg>
                <p className="text-sm">Image {index + 1}</p>
              </div>
            </div>
            <div className="p-3">
              <p className="text-sm text-gray-700 leading-relaxed text-center">
                {item.caption}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 