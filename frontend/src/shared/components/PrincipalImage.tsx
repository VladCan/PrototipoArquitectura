
export default function PrincipalImage() {
  return (
    <section className="relative w-screen max-w-full h-[900px] bg-[url('/images/homepage/photo.jpg')] bg-top bg-contain bg-no-repeat mx-auto">
      <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center">
        <p className="text-xl italic drop-shadow-md">Bienvenido a</p>
        <h1 className="text-6xl font-bold drop-shadow-lg my-2">Club Bedrock</h1>
        <p className="text-xl italic drop-shadow-md">"Un lugar para tu hogar"</p>
      </div>
    </section>
  );
}