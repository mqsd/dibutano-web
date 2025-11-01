interface PortfolioImageProps {
  id: number;
  title: string;
  image: string;
}

export function PortfolioImage({ id, title, image }: PortfolioImageProps) {
  return (
    <div key={id} className="relative">
      <div className="relative group">
        {/* Background decoration */}
        <div className="absolute -inset-4 bg-dibutano-gradient rounded-2xl blur opacity-10 group-hover:opacity-30 transition-opacity duration-300"></div>

        {/* Main image container */}
        <div className="relative bg-white p-2 rounded-2xl shadow-2xl group-hover:shadow-3xl transition-all duration-300 group-hover:-translate-y-2">
          <img
            src={image}
            alt={title}
            className="w-full h-auto rounded-xl object-cover"
          />

          {/* Overlay with subtle branding */}
          <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">
                {title}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}