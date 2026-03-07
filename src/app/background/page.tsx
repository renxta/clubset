export default function BackgroundPage() {
  return (
    <main className="min-h-screen bg-transparent text-white">
      <section className="flex min-h-screen items-center justify-center px-6 py-12">
        <div className="w-full max-w-5xl">
          <div className="rounded-[32px] bg-[linear-gradient(180deg,_rgba(0,0,0,0.55),_rgba(0,0,0,0.75)),url('/assets/mvp/login/login-bg-1.png')] bg-cover bg-center px-8 py-20 text-center">
            <h1 className="bg-gradient-to-r from-[#ff5900] to-white bg-clip-text text-[clamp(48px,8vw,96px)] font-black text-transparent">
              CLUBEST
            </h1>
          </div>
        </div>
      </section>
    </main>
  );
}
