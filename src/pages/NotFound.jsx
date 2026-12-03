import { Link } from "react-router-dom";
import { Mountain, ArrowLeft, Leaf } from "lucide-react";

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 pb-20 pt-36 text-center">

      <Mountain
        size={100}
        strokeWidth={1}
        className="mb-5 text-leaf"
      />

      <p className="font-heading text-8xl font-medium text-forest md:text-9xl">
        404
      </p>

      <div className="my-5 flex items-center gap-3 text-leaf">

        <span className="h-px w-12 bg-leaf/50" />

        <Leaf size={20} />

        <span className="h-px w-12 bg-leaf/50" />

      </div>

      <h1 className="font-heading text-5xl text-forest">
        Lost in the Hills?
      </h1>

      <p className="mt-5 max-w-md text-sm leading-7 text-forest/65">
        The page you are looking for may have moved
        or taken a different mountain trail.
      </p>

      <Link
        to="/"
        className="hill-leaf-button hill-leaf-primary mt-8"
      >
        <ArrowLeft size={18} />
        Return to Homepage
      </Link>

    </section>
  );
}