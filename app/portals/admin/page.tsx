export default function AdminPage() {
  
  return (
    <main className="mx-auto max-w-6xl space-y-8 p-6">
      <header>
        <p className="text-sm font-semibold">ZIYA ADMIN</p>
        <h1 className="mt-2 text-3xl font-semibold">Operations overview</h1>
        <p className="mt-2">Review activity across systems</p>
      </header>
      
      
      <section 
        aria-labelledby="priority-heading"
        className="space-y-3 rounded-xl border p-5"
      >
        <p className="text-sm font-semibold">PRIORITY QUEUE</p>
        <h2 id="priority-heading" className="text-xl font-semibold">
          High-cost pre-authorizations
        </h2>
          <p className="text-sm">
        Requests estimated 10,000+ will apear here
         </p>
        <p className="text-sm">Queue data will apear here </p>
      </section>
      
      <section 
        aria-labelledby="Operations summary"
        className="grid gap-4 md:grid-cols-3"
      >
      
        <article className="rounded-xl border p-5">
         <h2 className="text-sm font-medium">Active members</h2>
          <p className="mt-3 text-3xl font-semibold">-</p>
        </article>
      
        <article className="rounded-xl border p-5">
          <h2 className="text-sm font-medium">Pending settlements</h2>
          <p className="mt-3 text-3xl font-semibold">KES -</p>
        </article>
      </section>
      
      <section className="rounded-xl border -5">
        <h2 className=" text-sm font-semibold">Recent operations</h2>
        <p className="mt-2 text-sm">
          Claims and facility will apear here 
        </p>
      </section>
    </main>  
  );
}
