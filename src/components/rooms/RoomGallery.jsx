import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function RoomGallery({ images, roomName }) {
  const gallery = images?.length
    ? images
    : ["/images/hero/sunrise.png"];

  const [active, setActive] = useState(0);

  function nextImage() {
    setActive((previous) => (previous + 1) % gallery.length);
  }

  function previousImage() {
    setActive(
      (previous) =>
        (previous - 1 + gallery.length) % gallery.length
    );
  }

  function handleImageError(event) {
    if (!event.currentTarget.src.endsWith("/images/hero/sunrise.png")) {
      event.currentTarget.src = "/images/hero/sunrise.png";
    }
  }

  return (
    <div>

      <div className="relative h-[320px] overflow-hidden rounded-t-[100px] rounded-b-2xl bg-sunrise md:h-[500px]">

        <img
          src={gallery[active] || gallery[0]}
          alt={`${roomName} - view ${active + 1}`}
          onError={handleImageError}
          className="h-full w-full object-cover"
        />

        {gallery.length > 1 && (
          <>
            <button
              type="button"
              onClick={previousImage}
              aria-label="Previous image"
              className="absolute left-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-forest"
            >
              <ChevronLeft />
            </button>

            <button
              type="button"
              onClick={nextImage}
              aria-label="Next image"
              className="absolute right-5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-forest"
            >
              <ChevronRight />
            </button>
          </>
        )}

        <div className="absolute bottom-5 right-5 rounded-full bg-black/50 px-4 py-2 text-xs text-white">
          {active + 1} / {gallery.length}
        </div>

      </div>

      {gallery.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-3">

          {gallery.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`View image ${index + 1}`}
              aria-pressed={active === index}
              className={`h-20 w-24 overflow-hidden rounded-xl border-2 md:h-24 md:w-32 ${
                active === index
                  ? "border-leaf"
                  : "border-transparent"
              }`}
            >
              <img
                src={image}
                alt={`${roomName} thumbnail ${index + 1}`}
                onError={handleImageError}
                className="h-full w-full object-cover"
              />
            </button>
          ))}

        </div>
      )}

    </div>
  );
}