
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { albums } from "../../data/engagements";
import AlbumGallery from "../../components/AlbumGallery";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return albums.map((album) => ({
    slug: album.slug,
  }));
}

export default async function AlbumPage({ params }: Props) {
  const { slug } = await params;

  const album = albums.find((item) => item.slug === slug);

  if (!album) {
    notFound();
  }

  const currentIndex = albums.findIndex(
    (item) => item.slug === slug
  );

  const nextAlbum =
    albums[(currentIndex + 1) % albums.length];

  return (
    <main className="mx-auto max-w-[1440px] px-6 pb-20 pt-10 lg:px-16 lg:pt-16">

      {/* BACK BUTTON */}

      <Link
        href="/#work"
        className="group inline-flex items-center gap-3 text-sm font-medium transition-colors hover:text-[#1f38f2]"
      >
        <span className="text-xl transition-transform group-hover:-translate-x-1">
          ←
        </span>

        Back to engagements
      </Link>

      {/* ALBUM HEADER */}

      <section className="mt-10 lg:mt-16">

        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1f38f2]">
          {album.category}
        </p>

        <h1 className="mt-5 max-w-6xl text-[clamp(3rem,7vw,7rem)] font-medium leading-[0.95] tracking-[-0.055em]">
          {album.title}
        </h1>

        {/* EVENT INFORMATION */}

        <div className="mt-8 flex flex-wrap gap-10 border-t border-black/15 py-6 lg:gap-20">

          <div>
            <p className="text-xs uppercase tracking-widest text-black/50">
              Date
            </p>

            <p className="mt-2 text-lg font-medium">
              {album.date}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-black/50">
              Location
            </p>

            <p className="mt-2 text-lg font-medium">
              {album.location}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-black/50">
              Collection
            </p>

            <p className="mt-2 text-lg font-medium">
              {String(album.gallery.length).padStart(2, "0")} Photos
            </p>
          </div>

        </div>
      </section>

      {/* LARGE COVER IMAGE */}

      <section className="relative mt-4 aspect-[4/3] overflow-hidden bg-neutral-100 lg:aspect-[21/9]">

        <Image
          src={album.image}
          alt={album.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

      </section>

      {/* EVENT DESCRIPTION */}

      <section className="grid gap-6 py-14 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-20">

        <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1f38f2]">
          About the engagement
        </p>

        <p className="max-w-3xl whitespace-pre-line text-xl leading-relaxed tracking-tight lg:text-3xl">
          {album.description}
        </p>

      </section>

      {/* PHOTO GALLERY */}

     
{/* PHOTO GALLERY */}

<section>

  <div className="mb-8 flex items-end justify-between border-b border-black/15 pb-5">

    <h2 className="text-4xl font-medium tracking-[-0.05em] lg:text-6xl">
      In pictures.
    </h2>

    <p className="text-sm text-black/50">
      {album.gallery.length} photographs
    </p>

  </div>

  <AlbumGallery
    images={album.gallery}
    title={album.title}
  />

</section>


      {/* NEXT ALBUM */}

      <section className="mt-20 border-t border-black/20 pt-10 lg:mt-28">

        <Link
          href={`/engagements/${nextAlbum.slug}`}
          className="group flex items-center justify-between gap-8"
        >

          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-[#1f38f2]">
              Next engagement
            </p>

            <h2 className="mt-4 text-3xl font-medium leading-tight tracking-[-0.04em] lg:text-6xl">
              {nextAlbum.title}
            </h2>
          </div>

          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-black/30 text-2xl transition-all duration-300 group-hover:border-[#1f38f2] group-hover:bg-[#1f38f2] group-hover:text-white lg:h-20 lg:w-20 lg:text-4xl">
            ↗
          </span>

        </Link>

      </section>

    </main>
  );
}
