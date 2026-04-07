import { Wizard } from "@/components/wizard";

export default function Home() {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col bg-background relative overflow-hidden">
      {/* Background soft decorative blobs */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-secondary/30 rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[100px] translate-x-1/3 translate-y-1/3 pointer-events-none" />
      
      <header className="w-full p-6 flex justify-center relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-serif italic font-bold text-xl shadow-sm">
            P
          </div>
          <span className="font-serif text-2xl tracking-tight font-medium text-foreground">PawGuide</span>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col justify-center items-center px-4 relative z-10 w-full">
        <Wizard />
      </main>
    </div>
  );
}
