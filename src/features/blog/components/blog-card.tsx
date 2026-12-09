export interface BlogPost {
  id: string
  image: string
  imageAlt: string
  date: string
  readingTime: number
  title: string
  description: string
  href: string
}

interface BlogCardProps {
  post: BlogPost
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article
      className="
      group flex h-full flex-col overflow-hidden
      rounded-sm border border-border/60
      bg-bg-secondary transition-colors
      hover:border-primary/50
    "
    >
      <a
        href={post.href}
        aria-label={`Ler artigo: ${post.title}`}
        className="overflow-hidden focus-visible:outline-none
          focus-visible:ring-2 focus-visible:ring-ring"
      >
        <img
          src={post.image}
          alt={post.imageAlt}
          loading="lazy"
          className="
            aspect-[1.35/1] w-full object-cover
            transition-transform duration-300
            group-hover:scale-105
          "
        />
      </a>

      <div className="flex flex-1 flex-col gap-2 p-3">
        <div
          className="
          flex flex-wrap items-center gap-2
          text-[10px] text-fg-muted
        "
        >
          <time>{post.date}</time>
          <span aria-hidden="true">|</span>
          <span>Leitura de {post.readingTime} min</span>
        </div>

        <h3 className="text-xs font-bold leading-relaxed text-fg">
          {post.title}
        </h3>

        <p
          className="
          text-[10px] leading-relaxed text-fg-muted
        "
        >
          {post.description}
        </p>

        <a
          href={post.href}
          className="
            mt-auto inline-flex w-fit items-center gap-1
            pt-1 text-[10px] font-semibold text-primary
            transition-colors hover:text-primary-hover
            focus-visible:outline-none focus-visible:ring-2
            focus-visible:ring-ring
          "
        >
          Ler mais
          <span aria-hidden="true">→</span>
        </a>
      </div>
    </article>
  )
}
