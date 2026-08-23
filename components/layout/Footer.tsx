import { Noggles } from "@/components/icons/Noggles"

export function Footer() {
  return (
    <footer className="relative mt-16 bg-[hsl(var(--background))] pb-8 pt-12 md:mt-24">
      <div className="container mx-auto flex flex-col items-center gap-4 px-4">
        <Noggles />
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Benbodhi</p>
      </div>
    </footer>
  )
}
