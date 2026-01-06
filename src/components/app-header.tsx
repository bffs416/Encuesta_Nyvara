export function AppHeader() {
  return (
    <header className="md:col-span-2 flex flex-col md:flex-row justify-between md:items-end pb-8 border-b border-accent/20 mb-2">
      <div>
        <div className="text-xs uppercase tracking-[4px] text-accent font-bold mb-2">
          Asset Management Protocol
        </div>
        <h1 className="font-headline text-4xl font-bold text-accent">
          <span className="italic text-primary">PROTOCOLO</span> DE GESTIÓN
        </h1>
      </div>
      <div className="font-headline italic text-accent/80 border-b border-accent mt-5 md:mt-0">
        Registro Creativo Profesional
      </div>
    </header>
  );
}
